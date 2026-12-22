plugins {
    alias(libs.plugins.android.application)
}

android {
    namespace = "com.typegrid.notes"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.typegrid.notes"
        minSdk = 26
        targetSdk = 36
        versionCode = 9
        versionName = "1.0.9"
    }

    signingConfigs {
        create("release") {
            storeFile = file("typegrid-release.jks")
            storePassword = "TypeGrid2026!"
            keyAlias = "typegrid"
            keyPassword = "TypeGrid2026!"
            enableV1Signing = true
            enableV2Signing = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("release")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
        debug {
            isDebuggable = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

kotlin {
    jvmToolchain(17)
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.appcompat)
    implementation(libs.androidx.activity.ktx)
}
