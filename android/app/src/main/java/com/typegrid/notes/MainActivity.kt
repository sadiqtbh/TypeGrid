package com.typegrid.notes

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.print.PrintAttributes
import android.print.PrintManager
import android.provider.OpenableColumns
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsControllerCompat
import org.json.JSONObject
import java.io.File

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private var fileUploadCallback: ValueCallback<Array<Uri>>? = null
    private var pendingSaveBytes: ByteArray? = null
    private var pendingStartupJson: String? = null
    private var webReady: Boolean = false

    private val stateFile: File
        get() = File(filesDir, "typegrid_notes.json")

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val callback = fileUploadCallback
        fileUploadCallback = null
        if (callback == null) return@registerForActivityResult
        val data = result.data
        val uris: Array<Uri>? = when {
            result.resultCode != Activity.RESULT_OK || data == null -> null
            data.clipData != null -> {
                val count = data.clipData!!.itemCount
                Array(count) { i -> data.clipData!!.getItemAt(i).uri }
            }
            data.data != null -> arrayOf(data.data!!)
            else -> null
        }
        callback.onReceiveValue(uris)
    }

    private val saveDocumentLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val bytes = pendingSaveBytes
        pendingSaveBytes = null
        if (result.resultCode != Activity.RESULT_OK || bytes == null) return@registerForActivityResult
        val uri = result.data?.data ?: return@registerForActivityResult
        try {
            contentResolver.openOutputStream(uri)?.use { out ->
                out.write(bytes)
                out.flush()
            }
            runOnUiThread {
                Toast.makeText(this, "Saved to device", Toast.LENGTH_SHORT).show()
            }
        } catch (e: Exception) {
            runOnUiThread {
                Toast.makeText(this, "Could not save file: ${e.message}", Toast.LENGTH_SHORT).show()
            }
        }
    }

    inner class AndroidBridge {
        @JavascriptInterface
        fun saveState(json: String?): Boolean {
            if (json.isNullOrEmpty()) return false
            return try {
                val tmp = File(filesDir, "typegrid_notes.json.tmp")
                tmp.writeText(json, Charsets.UTF_8)
                if (stateFile.exists()) stateFile.delete()
                tmp.renameTo(stateFile)
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun loadState(): String {
            return try {
                if (stateFile.exists()) stateFile.readText(Charsets.UTF_8) else ""
            } catch (_: Exception) {
                ""
            }
        }

        @JavascriptInterface
        fun consumeStartupPayload(): String {
            val payload = pendingStartupJson ?: ""
            pendingStartupJson = null
            return payload
        }

        @JavascriptInterface
        fun copyText(text: String?): Boolean {
            if (text == null) return false
            return try {
                val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                cm.setPrimaryClip(ClipData.newPlainText("TypeGrid", text))
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun pasteText(): String {
            return try {
                val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                val clip = cm.primaryClip ?: return ""
                if (clip.itemCount > 0) clip.getItemAt(0).coerceToText(this@MainActivity)?.toString() ?: "" else ""
            } catch (_: Exception) {
                ""
            }
        }

        @JavascriptInterface
        fun setThemeMode(isDark: Boolean) {
            runOnUiThread { applySystemBars(isDark) }
        }

        @JavascriptInterface
        fun shareText(title: String?, body: String?) {
            val shareIntent = Intent(Intent.ACTION_SEND).apply {
                type = "text/plain"
                if (!title.isNullOrBlank()) putExtra(Intent.EXTRA_SUBJECT, title)
                putExtra(Intent.EXTRA_TEXT, body ?: "")
            }
            runOnUiThread {
                startActivity(Intent.createChooser(shareIntent, "Share note"))
            }
        }

        @JavascriptInterface
        fun saveFile(fileName: String?, mimeType: String?, payload: String?, isBase64: Boolean): Boolean {
            val safeName = if (fileName.isNullOrBlank()) "TypeGrid-note.txt" else fileName
            val safeMime = if (mimeType.isNullOrBlank()) "application/octet-stream" else mimeType
            val bytes = try {
                if (isBase64) Base64.decode(payload ?: "", Base64.DEFAULT)
                else (payload ?: "").toByteArray(Charsets.UTF_8)
            } catch (_: Exception) {
                return false
            }
            pendingSaveBytes = bytes
            val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                addCategory(Intent.CATEGORY_OPENABLE)
                type = safeMime
                putExtra(Intent.EXTRA_TITLE, safeName)
            }
            runOnUiThread {
                try {
                    saveDocumentLauncher.launch(intent)
                } catch (_: Exception) {
                    pendingSaveBytes = null
                    Toast.makeText(this@MainActivity, "File picker unavailable", Toast.LENGTH_SHORT).show()
                }
            }
            return true
        }

        @JavascriptInterface
        fun printPdf(title: String?, html: String?) {
            val jobTitle = if (title.isNullOrBlank()) "TypeGrid Note" else title
            val htmlDoc = html ?: ""
            runOnUiThread {
                val printWeb = WebView(this@MainActivity)
                printWeb.webViewClient = object : WebViewClient() {
                    override fun onPageFinished(view: WebView?, url: String?) {
                        val pm = getSystemService(Context.PRINT_SERVICE) as PrintManager
                        val adapter = printWeb.createPrintDocumentAdapter(jobTitle)
                        pm.print(jobTitle, adapter, PrintAttributes.Builder().build())
                    }
                }
                printWeb.loadDataWithBaseURL(null, htmlDoc, "text/html", "UTF-8", null)
            }
        }
    }

    private fun extractIncomingIntent(intent: Intent?) {
        if (intent == null) return
        try {
            when (intent.action) {
                Intent.ACTION_SEND -> {
                    val sharedText = intent.getStringExtra(Intent.EXTRA_TEXT)
                    val subject = intent.getStringExtra(Intent.EXTRA_SUBJECT) ?: "Shared Note"
                    if (!sharedText.isNullOrEmpty()) {
                        val obj = JSONObject().apply {
                            put("name", subject)
                            put("content", sharedText)
                        }
                        dispatchOrStoreIncoming(obj.toString())
                    }
                }
                Intent.ACTION_VIEW -> {
                    val uri = intent.data ?: return
                    val name = queryDisplayName(uri) ?: "Imported Note.txt"
                    val content = contentResolver.openInputStream(uri)?.use { stream ->
                        stream.readBytes().toString(Charsets.UTF_8)
                    } ?: return
                    val obj = JSONObject().apply {
                        put("name", name)
                        put("content", content)
                    }
                    dispatchOrStoreIncoming(obj.toString())
                }
            }
        } catch (_: Exception) {}
    }

    private fun queryDisplayName(uri: Uri): String? {
        return try {
            contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
                if (c.moveToFirst()) c.getString(0) else null
            } ?: uri.lastPathSegment
        } catch (_: Exception) {
            uri.lastPathSegment
        }
    }

    private fun dispatchOrStoreIncoming(jsonPayload: String) {
        if (webReady) {
            val quoted = JSONObject.quote(jsonPayload)
            runOnUiThread {
                webView.evaluateJavascript("window.typeGridOpenIncoming && window.typeGridOpenIncoming($quoted)", null)
            }
        } else {
            pendingStartupJson = jsonPayload
        }
    }

    private fun applySystemBars(isDark: Boolean) {
        val barColor = Color.parseColor(if (isDark) "#070B0E" else "#F8FAFC")
        window.statusBarColor = barColor
        window.navigationBarColor = barColor
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.isAppearanceLightStatusBars = !isDark
        controller.isAppearanceLightNavigationBars = !isDark
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        WindowCompat.setDecorFitsSystemWindows(window, true)
        applySystemBars(false)

        val isDebuggable = (applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE) != 0
        WebView.setWebContentsDebuggingEnabled(isDebuggable)

        webView = WebView(this)
        setContentView(webView)

        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.allowFileAccess = true
        settings.allowContentAccess = true
        settings.setSupportZoom(false)
        settings.builtInZoomControls = false
        settings.displayZoomControls = false
        settings.useWideViewPort = true
        settings.loadWithOverviewMode = true
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.safeBrowsingEnabled = false
        }

        webView.addJavascriptInterface(AndroidBridge(), "TypeGridAndroid")

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                view: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                fileUploadCallback?.onReceiveValue(null)
                fileUploadCallback = filePathCallback
                val acceptTypes = fileChooserParams?.acceptTypes?.filter { it.isNotBlank() }?.toTypedArray()
                val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = if (acceptTypes != null && acceptTypes.size == 1 && acceptTypes[0].contains("/")) {
                        acceptTypes[0]
                    } else {
                        "*/*"
                    }
                    if (fileChooserParams?.mode == FileChooserParams.MODE_OPEN_MULTIPLE) {
                        putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                    }
                }
                return try {
                    fileChooserLauncher.launch(Intent.createChooser(intent, "Choose file"))
                    true
                } catch (_: Exception) {
                    fileUploadCallback = null
                    false
                }
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView?, url: String?) {
                webReady = true
                val pending = pendingStartupJson
                if (!pending.isNullOrEmpty()) {
                    pendingStartupJson = null
                    val quoted = JSONObject.quote(pending)
                    webView.evaluateJavascript("window.typeGridOpenIncoming && window.typeGridOpenIncoming($quoted)", null)
                }
            }

            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val url = request?.url?.toString() ?: return false
                if (url.startsWith("file:///android_asset/") || url.startsWith("data:") || url.startsWith("blob:")) {
                    return false
                }
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                    true
                } catch (_: Exception) {
                    false
                }
            }

            override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                recreate()
                return true
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript("window.typeGridBack ? window.typeGridBack() : false") { result ->
                    val handled = result != null && (result == "true" || result == "\"true\"")
                    if (!handled) {
                        isEnabled = false
                        onBackPressedDispatcher.onBackPressed()
                        isEnabled = true
                    }
                }
            }
        })

        extractIncomingIntent(intent)
        webView.loadUrl("file:///android_asset/index.html")
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        extractIncomingIntent(intent)
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
    }

    override fun onPause() {
        webView.evaluateJavascript("window.typeGridFlushSave && window.typeGridFlushSave()", null)
        webView.onPause()
        super.onPause()
    }

    override fun onDestroy() {
        fileUploadCallback?.onReceiveValue(null)
        fileUploadCallback = null
        webView.destroy()
        super.onDestroy()
    }
}
