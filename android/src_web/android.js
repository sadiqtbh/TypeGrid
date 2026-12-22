(() => {
  'use strict';

  const LOGO_SRC = '__LOGO_DATA_URI__';
  const STORAGE_KEY = 'typegrid-local-notes-v1';
  const META_VERSION = 2;

  const ICONS = {
    menu: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.65"><path d="M20 7L4 7"/><path d="M20 12L4 12"/><path d="M20 17L4 17"/></g>',
    back: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M20 12H4M10 18L4 12L10 6"/>',
    search: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.65"><circle cx="11.5" cy="11.5" r="8.5"/><path d="M18.2168 18.2178L21.9994 22.0004"/></g>',
    grid: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M6.5 10.5C4.61438 10.5 3.67157 10.5 3.08579 9.91421C2.5 9.32843 2.5 8.38562 2.5 6.5C2.5 4.61438 2.5 3.67157 3.08579 3.08579C3.67157 2.5 4.61438 2.5 6.5 2.5C8.38562 2.5 9.32843 2.5 9.91421 3.08579C10.5 3.67157 10.5 4.61438 10.5 6.5C10.5 8.38562 10.5 9.32843 9.91421 9.91421C9.32843 10.5 8.38562 10.5 6.5 10.5Z"/><path d="M17.5 21.5C15.6144 21.5 14.6716 21.5 14.0858 20.9142C13.5 20.3284 13.5 19.3856 13.5 17.5C13.5 15.6144 13.5 14.6716 14.0858 14.0858C14.6716 13.5 15.6144 13.5 17.5 13.5C19.3856 13.5 20.3284 13.5 20.9142 14.0858C21.5 14.6716 21.5 15.6144 21.5 17.5C21.5 19.3856 21.5 20.3284 20.9142 20.9142C20.3284 21.5 19.3856 21.5 17.5 21.5Z"/><path d="M6.5 21.5C4.61438 21.5 3.67157 21.5 3.08579 20.9142C2.5 20.3284 2.5 19.3856 2.5 17.5C2.5 15.6144 2.5 14.6716 3.08579 14.0858C3.67157 13.5 4.61438 13.5 6.5 13.5C8.38562 13.5 9.32843 13.5 9.91421 14.0858C10.5 14.6716 10.5 15.6144 10.5 17.5C10.5 19.3856 10.5 20.3284 9.91421 20.9142C9.32843 21.5 8.38562 21.5 6.5 21.5Z"/><path d="M17.5 10.5C15.6144 10.5 14.6716 10.5 14.0858 9.91421C13.5 9.32843 13.5 8.38562 13.5 6.5C13.5 4.61438 13.5 3.67157 14.0858 3.08579C14.6716 2.5 15.6144 2.5 17.5 2.5C19.3856 2.5 20.3284 2.5 20.9142 3.08579C21.5 3.67157 21.5 4.61438 21.5 6.5C21.5 8.38562 21.5 9.32843 20.9142 9.91421C20.3284 10.5 19.3856 10.5 17.5 10.5Z"/></g>',
    listView: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.65"><path d="M20 7L4 7"/><path d="M15 12L4 12"/><path d="M9 17H4"/></g>',
    more: '<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>',
    plus: '<path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 5v14M5 12h14"/>',
    notes: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z"/><path d="M8 12H16"/><path d="M8 8H16"/><path d="M8 16H13"/></g>',
    folder: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M18 10L13 10"/><path d="M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.1506 6 18.8345 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z"/></g>',
    settings: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z"/></g>',
    pin: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6" d="M2 22L6.65323 17.342M19.0716 8.03562L15.9894 4.9502C13.8823 2.84101 12.8288 1.78641 11.6973 2.03606C10.5657 2.28571 10.0527 3.68593 9.02665 6.48636L8.3322 8.38177C8.05866 9.12835 7.92189 9.50164 7.67582 9.79038C7.56541 9.91994 7.43978 10.0357 7.30167 10.1351C6.99386 10.3567 6.61092 10.4623 5.84504 10.6735C4.11881 11.1494 3.2557 11.3873 2.93045 11.9521C2.78985 12.1962 2.71668 12.4734 2.71846 12.7552C2.72258 13.4071 3.35561 14.0408 4.62169 15.3081L8.73837 19.429C10.0125 20.7044 10.6496 21.3421 11.3052 21.3431C11.5816 21.3435 11.8532 21.2717 12.0933 21.1347C12.6629 20.8096 12.9021 19.9401 13.3806 18.2012C13.5909 17.4366 13.6961 17.0543 13.9169 16.7466C14.0136 16.6119 14.1257 16.489 14.251 16.3805C14.5372 16.1326 14.9081 15.9933 15.6498 15.7146L17.5669 14.9943C20.3364 13.9537 21.7211 13.4335 21.9652 12.3049C22.2092 11.1764 21.1633 10.1295 19.0716 8.03562Z"/>',
    download: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M3 15C3 17.8284 3 19.2426 3.87868 20.1213C4.75736 21 6.17157 21 9 21H15C17.8284 21 19.2426 21 20.1213 20.1213C21 19.2426 21 17.8284 21 15"/><path d="M12 3V16M8 11.625L12 16L16 11.625"/></g>',
    checkSquare: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z"/><path stroke-linejoin="round" d="M8.5 12.5L10.5 14.5L15.5 9.5"/></g>',
    archive: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M10.5 13.5H13.5C13.9659 13.5 14.1989 13.5 14.3827 13.4239C14.6277 13.3224 14.8224 13.1277 14.9239 12.8827C15 12.6989 15 12.4659 15 12C15 11.5341 15 11.3011 14.9239 11.1173C14.8224 10.8723 14.6277 10.6776 14.3827 10.5761C14.1989 10.5 13.9659 10.5 13.5 10.5H10.5C10.0341 10.5 9.80109 10.5 9.61732 10.5761C9.37229 10.6776 9.17761 10.8723 9.07612 11.1173C9 11.3011 9 11.5341 9 12C9 12.4659 9 12.6989 9.07612 12.8827C9.17761 13.1277 9.37229 13.3224 9.61732 13.4239C9.80109 13.5 10.0341 13.5 10.5 13.5Z"/><path d="M20.5 7V13C20.5 16.7712 20.5 18.6569 19.3284 19.8284C18.1569 21 16.2712 21 12.5 21H11.5C7.72876 21 5.84315 21 4.67157 19.8284C3.5 18.6569 3.5 16.7712 3.5 13V7"/><path d="M4 7H20C20.9428 7 21.4142 7 21.7071 6.70711C22 6.41421 22 5.94281 22 5C22 4.05719 22 3.58579 21.7071 3.29289C21.4142 3 20.9428 3 20 3H4C3.05719 3 2.58579 3 2.29289 3.29289C2 3.58579 2 4.05719 2 5C2 5.94281 2 6.41421 2.29289 6.70711C2.58579 7 3.05719 7 4 7Z"/></g>',
    trash: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M20.5001 6H3.5"/><path d="M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5"/><path d="M9.5 11L10 16"/><path d="M14.5 11L14 16"/><path d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6"/></g>',
    shield: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M21 11.9914C21 11.4234 21 10.8996 21 10.4167C21 7.21907 21 5.62028 20.6225 5.08241C20.245 4.54454 18.7417 4.02996 15.7351 3.00079L15.1623 2.80472C13.595 2.26824 12.8114 2 12 2C11.1886 2 10.405 2.26824 8.83772 2.80472L8.26491 3.00079C5.25832 4.02996 3.75503 4.54454 3.37752 5.08241C3 5.62028 3 7.21907 3 10.4167C3 10.8996 3 11.4234 3 11.9914C3 17.6294 7.23896 20.3655 9.89856 21.5273C10.62 21.8424 10.9807 22 12 22C13.0193 22 13.38 21.8424 14.1014 21.5273C16.761 20.3655 21 17.6294 21 11.9914Z"/><path stroke-linejoin="round" d="M9.5 12.4L10.9286 14L14.5 10"/></g>',
    lock: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.65"><path d="M8 22H16C18.8284 22 20.2426 22 21.1213 21.1213C22 20.2426 22 18.8284 22 16C22 13.1716 22 11.7574 21.1213 10.8787C20.2426 10 18.8284 10 16 10H8C5.17157 10 3.75736 10 2.87868 10.8787C2 11.7574 2 13.1716 2 16C2 18.8284 2 20.2426 2.87868 21.1213C3.75736 22 5.17157 22 8 22Z"/><path d="M6 10V8C6 4.68629 8.68629 2 12 2C15.3137 2 18 4.68629 18 8V10"/></g>',
    bolt: '<path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    undo: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" d="M4 7H15C16.8692 7 17.8039 7 18.5 7.40193C18.9561 7.66523 19.3348 8.04394 19.5981 8.49999C20 9.19615 20 10.1308 20 12C20 13.8692 20 14.8038 19.5981 15.5C19.3348 15.9561 18.9561 16.3348 18.5 16.5981C17.8039 17 16.8692 17 15 17H8.00001M7 10L4 7L7 4"/>',
    redo: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" d="M20 7H9C7.1308 7 6.1961 7 5.5 7.40193C5.0439 7.66523 4.6652 8.04394 4.4019 8.49999C4 9.19615 4 10.1308 4 12C4 13.8692 4 14.8038 4.4019 15.5C4.6652 15.9561 5.0439 16.3348 5.5 16.5981C6.1961 17 7.1308 17 9 17H16M17 10L20 7L17 4"/>',
    quote: '<path stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M9 9H5v5h4V9Zm0 5c0 2-1 3.5-3 4M19 9h-4v5h4V9Zm0 5c0 2-1 3.5-3 4"/>',
    share: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M19.5 5.5C19.5 6.88071 18.3807 8 17 8C15.6193 8 14.5 6.88071 14.5 5.5C14.5 4.11929 15.6193 3 17 3C18.3807 3 19.5 4.11929 19.5 5.5Z"/><path d="M14.5 18.5C14.5 17.1193 15.6193 16 17 16C18.3807 16 19.5 17.1193 19.5 18.5C19.5 19.8807 18.3807 21 17 21C15.6193 21 14.5 19.8807 14.5 18.5Z"/><path d="M4.5 12C4.5 10.6193 5.61929 9.5 7 9.5C8.38071 9.5 9.5 10.6193 9.5 12C9.5 13.3807 8.38071 14.5 7 14.5C5.61929 14.5 4.5 13.3807 4.5 12Z"/><path d="M9.09668 13.3628L14.9038 17.1374"/><path d="M9.09668 10.6372L14.9039 6.86258"/></g>',
    clock: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path stroke-linejoin="round" d="M12 8V12L14.5 14.5"/></g>',
    close: '<path stroke="currentColor" stroke-width="1.85" stroke-linecap="round" d="m6 6 12 12M18 6 6 18"/>',
    edit: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M22 10.5V12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2H13.5"/><path d="M16.652 3.45506L17.3009 2.80624C18.3759 1.73125 20.1188 1.73125 21.1938 2.80624C22.2687 3.88124 22.2687 5.62415 21.1938 6.69914L20.5449 7.34795M16.652 3.45506C16.652 3.45506 16.7331 4.83379 17.9497 6.05032C19.1662 7.26685 20.5449 7.34795 20.5449 7.34795M16.652 3.45506L10.6872 9.41993C10.2832 9.82394 10.0812 10.0259 9.90743 10.2487C9.70249 10.5114 9.52679 10.7957 9.38344 11.0965C9.26191 11.3515 9.17157 11.6225 8.99089 12.1646L8.41242 13.9M8.41242 13.9L8.03811 15.0229C7.9492 15.2897 8.01862 15.5837 8.21744 15.7826C8.41626 15.9814 8.71035 16.0508 8.97709 15.9619L10.1 15.5876L11.8354 15.0091C12.3775 14.8284 12.6485 14.7381 12.9035 14.6166C13.2043 14.4732 13.4886 14.2975 13.7513 14.0926C13.9741 13.9188 14.1761 13.7168 14.5801 13.3128L20.5449 7.34795M10.1 15.5876L8.41242 13.9"/></g>',
    image: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z"/><circle cx="16" cy="8" r="2"/><path d="M2 12.5001L3.75159 10.9675C4.66286 10.1702 6.03628 10.2159 6.89249 11.0721L11.1822 15.3618C11.8694 16.0491 12.9512 16.1428 13.7464 15.5839L14.0446 15.3744C15.1888 14.5702 16.7369 14.6634 17.7765 15.599L21 18.5001"/></g>'
  };

  const ico = (name, cls = '') =>
    `<svg class="tg-ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.notes}</svg>`;

  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const uid = () => 'n_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);

  const DEFAULT_FOLDERS = ['Work', 'Personal', 'Journal', 'Travel', 'Ideas'];

  let state = {
    metaVersion: META_VERSION,
    onboarded: false,
    notes: [],
    trash: [],
    folders: [...DEFAULT_FOLDERS],
    recentSearches: ['roadmap', 'offline', 'export'],
    settings: {
      theme: 'system', // 'system' | 'light' | 'dark'
      fontSize: 16,
      autosave: true,
      gestureSearch: true,
      showCounts: true,
      defaultExport: 'pdf',
      includeExportTitle: true,
      gridView: true
    }
  };

  let ui = {
    screen: 'home', // 'onboarding' | 'home' | 'editor' | 'search' | 'folders' | 'settings' | 'privacy'
    obSlide: 0,
    splashVisible: true,
    filter: 'All', // 'All' | 'Pinned' | 'Checklists' | 'Archive' | 'Trash' | 'Folder:<name>' | 'Tag:<name>'
    activeNoteId: null,
    drawerOpen: false,
    islandExpanded: false,
    islandSaving: false,
    lastSaveMs: 0,
    lastSaveIso: '',
    overflowOpen: false,
    exportOpen: false,
    exportFmt: 'pdf',
    folderModalOpen: false,
    noteMenuNoteId: null,
    searchQuery: '',
    searchScope: 'Everything', // 'Everything' | 'Titles' | 'Content' | 'Checklists'
    toastMsg: '',
    toastTimer: null,
    saveTimer: null
  };

  const root = document.getElementById('app');

  function readNativeState() {
    let raw = '';
    if (window.TypeGridAndroid) {
      try { raw = window.TypeGridAndroid.loadState() || ''; } catch (_) {}
    }
    if (!raw || raw.length < 3) {
      try { raw = localStorage.getItem(STORAGE_KEY) || ''; } catch (_) {}
    }
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.metaVersion === META_VERSION && Array.isArray(parsed.notes)) {
          state.onboarded = !!parsed.onboarded;
          state.notes = parsed.notes.map(normalizeNote);
          state.trash = Array.isArray(parsed.trash) ? parsed.trash.map(normalizeNote) : [];
          state.folders = Array.isArray(parsed.folders) && parsed.folders.length ? parsed.folders : [...DEFAULT_FOLDERS];
          state.recentSearches = Array.isArray(parsed.recentSearches) ? parsed.recentSearches : state.recentSearches;
          state.settings = Object.assign({}, state.settings, parsed.settings || {});
        } else {
          // Migrate legacy desktop/Android structure gracefully
          const legacyNotes = parsed.workspaces?.personal?.notes || parsed.notes || [];
          const legacyTrash = parsed.workspaces?.personal?.trash || parsed.trash || [];
          const validLegacy = legacyNotes.filter(n => (n.title || '').trim() || (n.body || '').trim());
          state.onboarded = !!(parsed.setupComplete || validLegacy.length);
          state.notes = validLegacy.map(n => normalizeNote({
            id: uid(),
            title: n.title || '',
            bodyText: n.body || '',
            bodyHtml: textToHtml(n.body || ''),
            folder: n.tag && n.tag !== 'Uncategorized' ? n.tag : 'Personal',
            pinned: !!n.pinned,
            archived: false,
            images: n.images || [],
            createdAt: n.createdAt || n.updatedAt || new Date().toISOString(),
            updatedAt: n.updatedAt || n.createdAt || new Date().toISOString()
          }));
          state.trash = legacyTrash.map(n => normalizeNote({
            id: uid(),
            title: n.title || '',
            bodyText: n.body || '',
            bodyHtml: textToHtml(n.body || ''),
            folder: n.tag && n.tag !== 'Uncategorized' ? n.tag : 'Personal',
            pinned: false,
            createdAt: n.createdAt || new Date().toISOString(),
            updatedAt: n.updatedAt || new Date().toISOString()
          }));
        }
      }
    } catch (_) {}
  }

  function normalizeNote(n) {
    const bodyText = typeof n.bodyText === 'string' ? n.bodyText : (typeof n.body === 'string' ? n.body : '');
    const bodyHtml = typeof n.bodyHtml === 'string' && n.bodyHtml ? n.bodyHtml : textToHtml(bodyText);
    return {
      id: n.id || uid(),
      title: String(n.title || ''),
      bodyHtml,
      bodyText: bodyText || htmlToText(bodyHtml),
      folder: n.folder || 'Work',
      tags: Array.isArray(n.tags) ? n.tags : extractTags(bodyText),
      pinned: !!n.pinned,
      archived: !!n.archived,
      images: Array.isArray(n.images) ? n.images : [],
      createdAt: n.createdAt || new Date().toISOString(),
      updatedAt: n.updatedAt || new Date().toISOString()
    };
  }

  function extractTags(text) {
    const found = (String(text || '').match(/#[a-zA-Z0-9_-]{2,24}/g) || []);
    return Array.from(new Set(found.map(t => t.toLowerCase())));
  }

  function writeStateNow() {
    const t0 = performance.now();
    const json = JSON.stringify(state);
    try { localStorage.setItem(STORAGE_KEY, json); } catch (_) {}
    if (window.TypeGridAndroid) {
      try { window.TypeGridAndroid.saveState(json); } catch (_) {}
    }
    const elapsed = Math.max(0, Math.round(performance.now() - t0));
    ui.lastSaveMs = elapsed;
    ui.lastSaveIso = new Date().toISOString();
    ui.islandSaving = false;
    updateIslandUI();
  }

  function scheduleSave(immediate = false) {
    if (immediate) {
      clearTimeout(ui.saveTimer);
      writeStateNow();
      return;
    }
    if (!state.settings.autosave) return;
    ui.islandSaving = true;
    updateIslandUI();
    clearTimeout(ui.saveTimer);
    ui.saveTimer = setTimeout(() => {
      writeStateNow();
    }, 180);
  }

  function resolveIsDark() {
    if (state.settings.theme === 'dark') return true;
    if (state.settings.theme === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function applyTheme() {
    const dark = resolveIsDark();
    document.body.classList.toggle('theme-dark', dark);
    document.documentElement.style.setProperty('--editor-font-size', state.settings.fontSize + 'px');
    if (window.TypeGridAndroid) {
      try { window.TypeGridAndroid.setThemeMode(dark); } catch (_) {}
    }
  }

  function toast(msg) {
    ui.toastMsg = msg;
    clearTimeout(ui.toastTimer);
    let el = document.querySelector('.toast-pill');
    if (el) {
      el.textContent = msg;
      el.hidden = false;
    }
    ui.toastTimer = setTimeout(() => {
      ui.toastMsg = '';
      const e2 = document.querySelector('.toast-pill');
      if (e2) e2.hidden = true;
    }, 2400);
  }

  /* === Rich HTML <-> Markdown/Plain Text Helpers === */
  function textToHtml(raw) {
    if (!raw) return '';
    const lines = String(raw).replace(/\r\n/g, '\n').split('\n');
    const out = [];
    for (const line of lines) {
      const doneM = line.match(/^\s*(?:- \[x\]|\[x\]|☑)\s*(.*)$/i);
      const todoM = line.match(/^\s*(?:- \[ \]|\[ \]|☐)\s*(.*)$/i);
      if (doneM || todoM) {
        const done = !!doneM;
        const txt = (doneM || todoM)[1] || '';
        out.push(`<div class="tg-check-item ${done ? 'is-done' : ''}" data-tg-check="${done ? '1' : '0'}"><span class="tg-check-box" contenteditable="false">${done ? '✓' : ''}</span><span class="tg-check-text">${esc(txt) || '<br>'}</span></div>`);
      } else if (line.startsWith('### ') || line.startsWith('## ') || line.startsWith('# ')) {
        out.push(`<h3>${esc(line.replace(/^#{1,3}\s+/, ''))}</h3>`);
      } else if (line.startsWith('> ')) {
        out.push(`<blockquote>${esc(line.slice(2))}</blockquote>`);
      } else if (line.match(/^\s*[-*•]\s+/)) {
        out.push(`<ul><li>${esc(line.replace(/^\s*[-*•]\s+/, ''))}</li></ul>`);
      } else if (!line.trim()) {
        out.push('<p><br></p>');
      } else {
        out.push(`<p>${esc(line)}</p>`);
      }
    }
    return out.join('');
  }

  function htmlToMarkdown(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const lines = [];
    const walk = (node) => {
      for (const ch of node.childNodes) {
        if (ch.nodeType === 3) {
          const t = ch.textContent;
          if (t) lines.push(t);
          continue;
        }
        if (ch.nodeType !== 1) continue;
        const tag = ch.tagName.toLowerCase();
        if (ch.classList.contains('tg-check-item')) {
          const done = ch.classList.contains('is-done');
          const txt = ch.querySelector('.tg-check-text')?.innerText || '';
          lines.push(`- [${done ? 'x' : ' '}] ${txt.trimEnd()}`);
        } else if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
          lines.push(`## ${(ch.innerText || '').trim()}`);
        } else if (tag === 'blockquote') {
          lines.push(`> ${(ch.innerText || '').trim()}`);
        } else if (tag === 'ul') {
          ch.querySelectorAll('li').forEach(li => lines.push(`- ${(li.innerText || '').trim()}`));
        } else if (tag === 'p' || tag === 'div') {
          const inner = (ch.innerText || '').replace(/\u00a0/g, ' ').trimEnd();
          lines.push(inner);
        } else {
          walk(ch);
        }
      }
    };
    walk(tmp);
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function htmlToText(html) {
    if (!html) return '';
    return htmlToMarkdown(html)
      .replace(/^##\s+/gm, '')
      .replace(/^>\s+/gm, '')
      .replace(/^- \[x\]\s*/gim, '☑ ')
      .replace(/^- \[ \]\s*/gim, '☐ ');
  }

  function countStats(text) {
    const s = String(text || '');
    const words = s.trim() ? s.trim().split(/\s+/).length : 0;
    return { words, chars: s.length };
  }

  function formatRelTime(iso) {
    if (!iso) return 'Just now';
    const diff = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diff < 60) return 'Now';
    if (diff < 3600) return Math.floor(diff / 60) + 'm';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h';
    if (diff < 604800) return Math.floor(diff / 86400) + 'd';
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function formatClock(iso) {
    if (!iso) return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  function noteHasChecklist(n) {
    return (n.bodyHtml || '').includes('tg-check-item') || /^\s*- \[[ x]\]/im.test(n.bodyText || '');
  }

  /* === OOXML DOCX Offline Generator === */
  function crc32(b) {
    let c, t = crc32.t;
    if (!t) {
      t = crc32.t = [];
      for (let n = 0; n < 256; n++) {
        c = n;
        for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        t[n] = c >>> 0;
      }
    }
    c = -1;
    for (let i = 0; i < b.length; i++) c = t[(c ^ b[i]) & 255] ^ (c >>> 8);
    return (c ^ -1) >>> 0;
  }

  function zipStore(files) {
    const enc = new TextEncoder(), parts = [], cen = [];
    let off = 0;
    for (const [name, str] of files) {
      const nb = enc.encode(name), d = enc.encode(str), crc = crc32(d);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint32(14, crc, true);
      h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, nb.length, true);
      parts.push(new Uint8Array(h.buffer), nb, d);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true);
      c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true);
      c.setUint16(28, nb.length, true); c.setUint32(42, off, true);
      cen.push(new Uint8Array(c.buffer), nb);
      off += 30 + nb.length + d.length;
    }
    const cs = cen.reduce((a, x) => a + x.length, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true);
    e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
    const all = [...parts, ...cen, new Uint8Array(e.buffer)];
    const out = new Uint8Array(all.reduce((a, x) => a + x.length, 0));
    let p = 0;
    for (const x of all) { out.set(x, p); p += x.length; }
    return out;
  }

  function buildDocxBase64(note, includeTitle) {
    const x = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const para = (t, title) => `<w:p>${title ? '<w:pPr><w:spacing w:after="240"/></w:pPr>' : ''}<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>${title ? '<w:b/><w:sz w:val="36"/>' : '<w:sz w:val="24"/>'}</w:rPr><w:t xml:space="preserve">${x(t)}</w:t></w:r></w:p>`;
    const body = (includeTitle ? para(note.title || 'Untitled note', 1) : '') +
      String(note.bodyText || htmlToText(note.bodyHtml) || '').split(/\r?\n/).map(l => para(l, 0)).join('');
    const W = 'http://schemas.openxmlformats.org/';
    const bytes = zipStore([
      ['[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${W}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`],
      ['_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${W}package/2006/relationships"><Relationship Id="rId1" Type="${W}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
      ['word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="${W}wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>`]
    ]);
    let b = '';
    for (let i = 0; i < bytes.length; i += 8192) b += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(b);
  }

  function exportNoteWithFormat(note, fmt, includeTitle) {
    if (!note) return;
    const baseName = ((note.title || 'TypeGrid-note').trim().replace(/[\\/:*?"<>|]+/g, '-')) || 'TypeGrid-note';
    if (fmt === 'pdf') {
      const heading = includeTitle ? `<h1 style="font-size:24px;margin:0 0 12px;font-family:sans-serif;color:#0F172A">${esc(note.title || 'Untitled note')}</h1>` : '';
      const docHtml = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:sans-serif;color:#0F172A;padding:28px 34px;line-height:1.65}h2,h3{margin:16px 0 8px}blockquote{border-left:3px solid #0070FF;padding-left:12px;color:#475569;margin:10px 0}.tg-check-item{display:flex;gap:8px;margin:6px 0}.tg-check-box{display:inline-block;width:14px;height:14px;border:1px solid #94A3B8;border-radius:3px;text-align:center;line-height:14px;font-size:10px}.tg-check-item.is-done .tg-check-box{background:#0070FF;color:#fff;border-color:#0070FF}.tg-check-item.is-done .tg-check-text{text-decoration:line-through;color:#64748B}</style></head><body>${heading}${note.bodyHtml || `<p>${esc(note.bodyText || '')}</p>`}</body></html>`;
      if (window.TypeGridAndroid) {
        window.TypeGridAndroid.printPdf(baseName, docHtml);
      } else {
        window.print();
      }
      toast('Opening PDF exporter');
      return;
    }
    if (fmt === 'docx') {
      const b64 = buildDocxBase64(note, includeTitle);
      if (window.TypeGridAndroid) {
        window.TypeGridAndroid.saveFile(baseName + '.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', b64, true);
      } else {
        downloadBlob(Uint8Array.from(atob(b64), c => c.charCodeAt(0)), baseName + '.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      }
      toast('Exported ' + baseName + '.docx');
      return;
    }
    if (fmt === 'md') {
      const md = (includeTitle && note.title ? `# ${note.title}\n\n` : '') + htmlToMarkdown(note.bodyHtml || '');
      if (window.TypeGridAndroid) {
        window.TypeGridAndroid.saveFile(baseName + '.md', 'text/markdown', md, false);
      } else {
        downloadBlob(md, baseName + '.md', 'text/markdown');
      }
      toast('Saved ' + baseName + '.md');
      return;
    }
    const txt = (includeTitle && note.title ? `${note.title}\n\n` : '') + (note.bodyText || htmlToText(note.bodyHtml));
    if (window.TypeGridAndroid) {
      window.TypeGridAndroid.saveFile(baseName + '.txt', 'text/plain', txt, false);
    } else {
      downloadBlob(txt, baseName + '.txt', 'text/plain');
    }
    toast('Saved ' + baseName + '.txt');
  }

  function downloadBlob(data, filename, mime) {
    const url = URL.createObjectURL(new Blob([data], { type: mime }));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* === CRUD Actions === */
  function getActiveNote() {
    return state.notes.find(n => n.id === ui.activeNoteId) || null;
  }

  function createNewNote(initial = {}) {
    const folder = ui.filter.startsWith('Folder:') ? ui.filter.slice(7) : (initial.folder || 'Work');
    const n = normalizeNote({
      id: uid(),
      title: initial.title || '',
      bodyHtml: initial.bodyHtml || '',
      bodyText: initial.bodyText || '',
      folder,
      pinned: ui.filter === 'Pinned',
      archived: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    state.notes.unshift(n);
    ui.activeNoteId = n.id;
    ui.screen = 'editor';
    ui.drawerOpen = false;
    scheduleSave(true);
    render();
    setTimeout(() => document.querySelector('.editor-title-input')?.focus(), 40);
  }

  function openNote(id) {
    ui.activeNoteId = id;
    ui.screen = 'editor';
    ui.drawerOpen = false;
    ui.islandExpanded = false;
    ui.overflowOpen = false;
    render();
  }

  function syncEditorFromDom() {
    const n = getActiveNote();
    if (!n) return;
    const tEl = document.querySelector('.editor-title-input');
    const bEl = document.querySelector('.editor-surface');
    if (tEl) n.title = tEl.value;
    if (bEl) {
      n.bodyHtml = bEl.innerHTML;
      n.bodyText = htmlToText(n.bodyHtml);
      n.tags = extractTags(n.title + ' ' + n.bodyText);
    }
    n.updatedAt = new Date().toISOString();
    updateEditorCountsUI(n);
  }

  function updateEditorCountsUI(n) {
    const cEl = document.querySelector('.editor-counts-text');
    if (cEl && state.settings.showCounts) {
      const st = countStats(n.bodyText || '');
      cEl.textContent = `${st.words} word${st.words === 1 ? '' : 's'} · ${st.chars} char${st.chars === 1 ? '' : 's'}`;
    }
  }

  function updateIslandUI() {
    const pill = document.querySelector('.dynamic-island-pill');
    const label = document.querySelector('.dynamic-island-pill .island-label');
    if (pill && label) {
      pill.classList.toggle('is-saving', ui.islandSaving);
      if (ui.islandSaving) {
        label.textContent = 'Saving...';
      } else if (ui.screen === 'editor') {
        label.textContent = `Saved · ${ui.lastSaveMs} ms`;
      } else {
        label.textContent = 'Saved';
      }
    }
    if (ui.islandExpanded) {
      const expTime = document.querySelector('.island-exp-time');
      const expCounts = document.querySelector('.island-exp-counts');
      if (expTime) expTime.textContent = `Saved ${formatClock(ui.lastSaveIso)}`;
      if (expCounts) {
        const n = getActiveNote();
        const text = n ? (n.bodyText || '') : state.notes.map(x => x.bodyText || '').join(' ');
        const st = countStats(text);
        expCounts.textContent = `${st.words} words · ${st.chars} chars`;
      }
    }
  }

  /* === Onboarding Art === */
  function onboardingMarkup() {
    const slide = ui.obSlide;
    const slides = [
      {
        art: `
          <div class="ob-art">
            <div class="ob-halo"></div>
            <div class="ob-card-mock">
              <div class="ob-bolt">${ico('bolt')}</div>
              <strong style="font-size:13px">Journal</strong>
              <div class="ob-line"></div>
              <div class="ob-line cyan"></div>
              <div class="ob-line short"></div>
            </div>
            <div class="ob-chip"><span class="island-dot" style="width:7px;height:7px"></span> Autosaved locally (0 ms)</div>
          </div>`,
        title: 'Autosaved on every keystroke',
        body: 'Never press save again. TypeGrid writes your words to disk instantly, so a sudden restart can never cost you a sentence.',
        cta: 'Next &rsaquo;'
      },
      {
        art: `
          <div class="ob-art">
            <div class="ob-halo"></div>
            <div class="ob-shield">${ico('lock')}</div>
            <span class="ob-float-tag" style="top:34px;left:16px">No cloud</span>
            <span class="ob-float-tag" style="top:58px;right:12px">No account</span>
            <span class="ob-float-tag" style="bottom:32px;left:24px">No tracking</span>
          </div>`,
        title: '100% offline. Zero accounts.',
        body: 'No sign-up, no telemetry, no servers. Your notes live only on this phone, and even we cannot read them.',
        cta: 'Next &rsaquo;'
      },
      {
        art: `
          <div class="ob-art">
            <div class="ob-halo"></div>
            <div style="width:186px;height:34px;border-radius:11px;background:var(--card);border:1px solid var(--blue);display:flex;align-items:center;gap:6px;padding:0 10px;position:absolute;top:24px;font-size:12px;box-shadow:var(--shadow-sm)">
              ${ico('search')} <span>roadmap</span>
            </div>
            <div class="ob-formats" style="margin-top:34px">
              <div class="ob-fmt pdf">PDF</div>
              <div class="ob-fmt docx">DOCX</div>
              <div class="ob-fmt md">MD</div>
              <div class="ob-fmt txt">TXT</div>
            </div>
            <div class="ob-chip" style="bottom:6px;color:var(--ink)">Exports are created on your device</div>
          </div>`,
        title: 'Find fast. Export anywhere.',
        body: 'Fuzzy search across thousands of notes in milliseconds. Export to PDF, DOCX, Markdown or plain text anytime.',
        cta: 'Start writing ✓'
      }
    ];
    const s = slides[slide] || slides[0];
    return `
      <div class="onboarding-view">
        <div class="ob-top">
          <button type="button" class="ob-skip" data-action="ob-skip">Skip</button>
        </div>
        <div class="ob-stage">
          ${s.art}
          <h2>${s.title}</h2>
          <p>${s.body}</p>
        </div>
        <div class="ob-dots">
          ${[0, 1, 2].map(i => `<span class="${i === slide ? 'active' : ''}"></span>`).join('')}
        </div>
        <button type="button" class="btn-primary-full" data-action="ob-next">${s.cta}</button>
      </div>`;
  }

  /* === Top Header + Dynamic Island === */
  function islandMarkup() {
    const label = ui.islandSaving ? 'Saving...' : (ui.screen === 'editor' ? `Saved · ${ui.lastSaveMs} ms` : 'Saved');
    return `
      <div class="island-anchor">
        <button type="button" class="dynamic-island-pill ${ui.islandSaving ? 'is-saving' : ''}" data-action="toggle-island" aria-label="Autosave status">
          <span class="island-dot" aria-hidden="true"></span>
          <span class="island-label">${label}</span>
          ${ui.screen === 'editor' ? '<span class="island-chev">⌄</span>' : ''}
        </button>
      </div>`;
  }

  function islandExpandedMarkup() {
    if (!ui.islandExpanded) return '';
    const n = getActiveNote();
    const st = countStats(n ? (n.bodyText || '') : state.notes.map(x => x.bodyText || '').join(' '));
    return `
      <div class="island-backdrop" data-action="close-island"></div>
      <div class="island-expanded-card" role="dialog" aria-label="Dynamic Island details">
        <div class="island-exp-head">
          <div class="island-exp-head-left">
            <span class="island-dot" aria-hidden="true"></span>
            <span>Saved · ${ui.lastSaveMs} ms</span>
            <button type="button" data-action="close-island" style="color:#CBD5E1;padding:2px 6px" aria-label="Collapse">^</button>
          </div>
        </div>
        <div class="island-exp-time">Saved ${formatClock(ui.lastSaveIso)}</div>
        <div class="island-exp-counts">${st.words} words · ${st.chars} chars</div>
        <div class="island-exp-sub">Every keystroke · Local autosave · This device</div>
        <div class="island-exp-actions">
          ${n ? `<button type="button" class="island-exp-btn ${n.pinned ? 'active' : ''}" data-action="toggle-pin">${ico('pin')} ${n.pinned ? 'Pinned' : 'Pin'}</button>
                 <button type="button" class="island-exp-btn" data-action="open-export">${ico('download')} Export</button>`
               : `<button type="button" class="island-exp-btn" data-action="cycle-theme">Theme: ${esc(state.settings.theme)}</button>
                  <button type="button" class="island-exp-btn" data-action="new-note">${ico('plus')} New note</button>`}
        </div>
      </div>`;
  }

  /* === 03 / 10 / 12 Home Notes View === */
  function homeViewMarkup() {
    const allLive = state.notes.filter(n => !n.archived);
    const filter = ui.filter;
    let filtered = [];
    if (filter === 'Archive') filtered = state.notes.filter(n => n.archived);
    else if (filter === 'Trash') filtered = state.trash;
    else if (filter === 'Pinned') filtered = allLive.filter(n => n.pinned);
    else if (filter === 'Checklists') filtered = allLive.filter(noteHasChecklist);
    else if (filter.startsWith('Folder:')) filtered = allLive.filter(n => n.folder === filter.slice(7));
    else if (filter.startsWith('Tag:')) filtered = allLive.filter(n => (n.tags || []).includes(filter.slice(4)));
    else filtered = allLive;

    const chips = ['All', 'Pinned', ...state.folders, 'Checklists'];
    const chipRow = `
      <div class="chips-strip">
        ${chips.map(c => {
          const key = (c === 'All' || c === 'Pinned' || c === 'Checklists') ? c : ('Folder:' + c);
          return `<button type="button" class="chip-pill ${filter === key ? 'active' : ''}" data-filter="${esc(key)}">${esc(c)}</button>`;
        }).join('')}
      </div>`;

    let bodyHtml = '';
    if (!filtered.length) {
      bodyHtml = `
        <div class="empty-state">
          <div class="empty-illus">
            <img src="${LOGO_SRC}" alt="">
            <span class="empty-edit-badge">${ico('edit')}</span>
          </div>
          <h2>${filter === 'Trash' ? 'Trash is empty' : 'A clean page, just for you'}</h2>
          <p>${filter === 'Trash' ? 'Deleted notes appear here until you clear trash.' : 'No notes yet. Start typing and TypeGrid saves every keystroke privately, on this device.'}</p>
          <div class="empty-meta-row">
            <span>• Offline</span><span>• No account</span><span>• Free forever</span>
          </div>
          ${filter === 'Trash' ? '' : `
            <div class="empty-actions">
              <button type="button" class="btn-primary-full" data-action="new-note">${ico('plus')} Write your first note</button>
              <button type="button" class="btn-outline-full" data-action="import-files">${ico('folder')} Import .md or .txt files</button>
            </div>`}
        </div>`;
    } else {
      const pinnedList = filter === 'All' ? filtered.filter(n => n.pinned) : [];
      const restList = filter === 'All' ? filtered.filter(n => !n.pinned) : filtered;
      const gridCls = state.settings.gridView ? 'notes-grid' : 'notes-grid is-list';
      const renderCard = (n) => {
        const lines = (n.bodyText || '').split(/\r?\n/).filter(Boolean);
        const checkLines = lines.filter(l => l.startsWith('☑') || l.startsWith('☐'));
        const isChecklist = checkLines.length > 0;
        const previewMarkup = isChecklist
          ? checkLines.slice(0, 3).map(l => {
              const done = l.startsWith('☑');
              const clean = l.replace(/^[☑☐]\s*/, '');
              return `<div class="note-card-check ${done ? 'done' : ''}"><span class="note-card-check-dot">${done ? '✓' : ''}</span><span>${esc(clean)}</span></div>`;
            }).join('')
          : `<p class="note-card-preview">${esc((n.bodyText || '').trim().slice(0, 110) || 'Empty note')}</p>`;
        const badgeLabel = isChecklist && n.folder === 'Work' ? 'Checklist' : (n.folder || 'Note');
        return `
          <button type="button" class="note-card" data-open-note="${esc(n.id)}" ${filter === 'Trash' ? 'data-is-trash="1"' : ''}>
            <div>
              <h3 class="note-card-title">${esc(n.title || 'Untitled note')}</h3>
              ${previewMarkup}
            </div>
            <div class="note-card-foot">
              <span class="tag-badge">${esc(badgeLabel)}</span>
              <span>${formatRelTime(n.updatedAt || n.createdAt)}</span>
            </div>
          </button>`;
      };
      bodyHtml = `
        ${pinnedList.length ? `<div class="section-kicker">Pinned</div><div class="${gridCls}">${pinnedList.map(renderCard).join('')}</div>` : ''}
        ${restList.length ? `<div class="section-kicker">${filter === 'All' ? 'All notes' : esc(filter.replace('Folder:', '').replace('Tag:', ''))}</div><div class="${gridCls}">${restList.map(renderCard).join('')}</div>` : ''}`;
    }

    return `
      <header class="app-topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn" data-action="open-drawer" aria-label="Menu">${ico('menu')}</button>
          <div class="brand-lockup"><img src="${LOGO_SRC}" alt=""><span>TypeGrid</span></div>
        </div>
        ${islandMarkup()}
        <div class="topbar-right">
          <button type="button" class="icon-btn" data-action="toggle-grid" aria-label="Toggle grid">${ico(state.settings.gridView ? 'listView' : 'grid')}</button>
          <button type="button" class="icon-btn" data-action="toggle-overflow" aria-label="More">${ico('more')}</button>
        </div>
      </header>
      <main class="main-scroll" id="home-scroll">
        <button type="button" class="home-search-pill" data-action="go-search">
          ${ico('search')}
          <span>Search ${allLive.length} note${allLive.length === 1 ? '' : 's'}</span>
        </button>
        ${chipRow}
        ${bodyHtml}
      </main>
      ${filter !== 'Trash' ? `<button type="button" class="fab-new" data-action="new-note">${ico('plus')} New note</button>` : ''}
      ${bottomNavMarkup('home')}`;
  }

  /* === 04 / 11 Editor View === */
  function editorViewMarkup() {
    const n = getActiveNote();
    if (!n) {
      ui.screen = 'home';
      return homeViewMarkup();
    }
    const st = countStats(n.bodyText || '');
    const imgsHtml = (n.images && n.images.length)
      ? `<div class="editor-images-strip">${n.images.map((im, idx) => `
          <div class="editor-thumb-wrap">
            <img src="${im.url}" alt="${esc(im.name || '')}">
            <button type="button" class="editor-thumb-rm" data-rm-img="${idx}" aria-label="Remove image">×</button>
          </div>`).join('')}</div>`
      : '';
    return `
      <header class="app-topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn" data-action="back-home" aria-label="Back">${ico('back')}</button>
        </div>
        ${islandMarkup()}
        <div class="topbar-right">
          <button type="button" class="icon-btn" data-action="open-export" aria-label="Export">${ico('download')}</button>
          <button type="button" class="icon-btn" data-action="toggle-overflow" aria-label="More options">${ico('more')}</button>
        </div>
      </header>
      <div class="editor-scroll">
        <textarea class="editor-title-input" rows="1" placeholder="Note title" aria-label="Note title">${esc(n.title)}</textarea>
        <div class="editor-meta-row">
          <button type="button" class="meta-pill" data-action="cycle-folder">${ico('folder', 'tg-ico')} ${esc(n.folder || 'Work')}</button>
          <span style="display:inline-flex;align-items:center;gap:4px">${ico('clock')} Edited ${formatRelTime(n.updatedAt).toLowerCase()}</span>
          <button type="button" class="meta-chip-btn ${n.pinned ? 'active' : ''}" data-action="toggle-pin">${ico('pin')} ${n.pinned ? 'Pinned' : 'Pin'}</button>
        </div>
        <div class="editor-surface" contenteditable="true" spellcheck="true" data-placeholder="Start writing cleanly...">${n.bodyHtml || ''}</div>
        ${imgsHtml}
      </div>
      <div class="editor-bottom-dock">
        <div class="editor-status-line">
          <span class="editor-counts-text">${state.settings.showCounts ? `${st.words} word${st.words === 1 ? '' : 's'} · ${st.chars} char${st.chars === 1 ? '' : 's'}` : ''}</span>
          <span class="editor-status-saved">✓ Saved on device</span>
        </div>
        <div class="editor-format-bar" role="toolbar" aria-label="Formatting">
          <button type="button" class="fmt-btn" data-fmt="bold" aria-label="Bold"><strong>B</strong></button>
          <button type="button" class="fmt-btn" data-fmt="italic" aria-label="Italic"><em>I</em></button>
          <button type="button" class="fmt-btn" data-fmt="underline" aria-label="Underline"><span style="text-decoration:underline">U</span></button>
          <span class="fmt-sep"></span>
          <button type="button" class="fmt-btn" data-fmt="heading" aria-label="Heading">H</button>
          <button type="button" class="fmt-btn" data-fmt="checklist" aria-label="Checklist">${ico('checkSquare')}</button>
          <button type="button" class="fmt-btn" data-fmt="list" aria-label="Bullets">${ico('listView')}</button>
          <button type="button" class="fmt-btn" data-fmt="quote" aria-label="Quote">${ico('quote')}</button>
          <span class="fmt-sep"></span>
          <button type="button" class="fmt-btn" data-fmt="undo" aria-label="Undo">${ico('undo')}</button>
          <button type="button" class="fmt-btn" data-fmt="redo" aria-label="Redo">${ico('redo')}</button>
        </div>
      </div>`;
  }

  /* === 05 Search View === */
  function highlightSnippet(text, query) {
    const clean = String(text || '').trim();
    if (!query) return esc(clean.slice(0, 130));
    const idx = clean.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return esc(clean.slice(0, 130));
    const start = Math.max(0, idx - 32);
    const slice = clean.slice(start, start + 135);
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
    return (start > 0 ? '…' : '') + esc(slice).replace(re, '<mark>$1</mark>');
  }

  function searchViewMarkup() {
    const q = ui.searchQuery.trim();
    const ql = q.toLowerCase();
    const scopes = ['Everything', 'Titles', 'Content', 'Checklists'];
    const t0 = performance.now();
    const pool = state.notes.filter(n => !n.archived);
    const results = pool.filter(n => {
      if (ui.searchScope === 'Checklists' && !noteHasChecklist(n)) return false;
      if (!ql) return true;
      const t = (n.title || '').toLowerCase();
      const b = (n.bodyText || '').toLowerCase();
      if (ui.searchScope === 'Titles') return t.includes(ql);
      if (ui.searchScope === 'Content') return b.includes(ql);
      return t.includes(ql) || b.includes(ql);
    });
    const elapsedMs = Math.max(1, Math.round(performance.now() - t0));

    return `
      <div class="search-header">
        <button type="button" class="icon-btn" data-action="back-home" aria-label="Back">${ico('back')}</button>
        <div class="search-input-wrap">
          ${ico('search')}
          <input id="tg-search-box" type="search" placeholder="Search notes, tasks, code..." value="${esc(ui.searchQuery)}" autofocus>
          ${q ? `<button type="button" data-action="clear-search" aria-label="Clear">${ico('close')}</button>` : ''}
        </div>
      </div>
      <main class="main-scroll">
        <div class="chips-strip">
          ${scopes.map(s => `<button type="button" class="chip-pill ${ui.searchScope === s ? 'active' : ''}" data-search-scope="${s}">${s}</button>`).join('')}
        </div>
        ${q ? `
          <div class="search-meta-stats">
            <span>${results.length} result${results.length === 1 ? '' : 's'} · ${elapsedMs} ms · searched on device</span>
          </div>
          ${results.map(n => `
            <button type="button" class="search-result-card" data-open-note="${esc(n.id)}">
              <h4>${highlightSnippet(n.title || 'Untitled note', q)}</h4>
              <p>${highlightSnippet(n.bodyText || 'Empty note', q)}</p>
              <div class="note-card-foot">
                <span class="tag-badge">${esc(n.folder || 'Work')}</span>
                <span>${formatRelTime(n.updatedAt)}</span>
              </div>
            </button>`).join('') || '<p style="color:var(--muted);text-align:center;padding:28px 0">No matching notes on device.</p>'}
        ` : `
          <div class="section-kicker">Recent searches</div>
          <div class="recent-chips">
            ${state.recentSearches.map(r => `<button type="button" class="chip-pill" data-pick-search="${esc(r)}">${esc(r)}</button>`).join('')}
          </div>
          <div class="gesture-tip-box">
            ${ico('search')}
            <span><strong>Gesture search:</strong> Swipe down on the notes list anywhere on Home to jump right here.</span>
          </div>
        `}
      </main>
      ${bottomNavMarkup('search')}`;
  }

  /* === Folders View === */
  function foldersViewMarkup() {
    const allLive = state.notes.filter(n => !n.archived);
    return `
      <header class="app-topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn" data-action="open-drawer" aria-label="Menu">${ico('menu')}</button>
          <span class="topbar-title">Folders</span>
        </div>
        ${islandMarkup()}
        <div class="topbar-right">
          <button type="button" class="icon-btn" data-action="add-folder" aria-label="New folder">${ico('plus')}</button>
        </div>
      </header>
      <main class="main-scroll">
        <div class="folders-grid">
          ${state.folders.map(f => {
            const cnt = allLive.filter(n => n.folder === f).length;
            return `
              <button type="button" class="folder-card" data-open-folder="${esc(f)}">
                <span class="tag-badge">${ico('folder')}</span>
                <strong>${esc(f)}</strong>
                <span>${cnt} note${cnt === 1 ? '' : 's'}</span>
              </button>`;
          }).join('')}
        </div>
      </main>
      ${bottomNavMarkup('folders')}`;
  }

  /* === 08 Settings View === */
  function settingsViewMarkup() {
    const st = state.settings;
    return `
      <header class="app-topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn" data-action="back-home" aria-label="Back">${ico('back')}</button>
          <span class="topbar-title">Settings</span>
        </div>
        <span></span>
        <span></span>
      </header>
      <main class="main-scroll">
        <div class="settings-group-label">Appearance</div>
        <div class="panel-card">
          <div style="font-weight:700;font-size:14px">Theme</div>
          <div class="segmented-3">
            ${['system', 'light', 'dark'].map(m => `<button type="button" class="${st.theme === m ? 'active' : ''}" data-set-theme="${m}">${m[0].toUpperCase() + m.slice(1)}</button>`).join('')}
          </div>
        </div>
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <strong style="font-size:14px">Font size</strong>
            <span style="font-size:12.5px;font-weight:700;color:var(--blue)">${st.fontSize} px</span>
          </div>
          <input type="range" id="tg-font-slider" min="13" max="22" value="${st.fontSize}" style="width:100%;accent-color:var(--blue)">
          <div class="font-preview-box">The quick brown fox types without friction.</div>
        </div>

        <div class="settings-group-label">Writing</div>
        <div class="panel-card">
          <div class="setting-row">
            <div class="setting-row-copy"><strong>Autosave on every keystroke</strong><small>Zero latency · Stored on device</small></div>
            <button type="button" class="tg-switch ${st.autosave ? 'on' : ''}" data-toggle-setting="autosave" aria-label="Toggle autosave"></button>
          </div>
          <div class="setting-row">
            <div class="setting-row-copy"><strong>Gesture search</strong><small>Swipe down on notes list to search</small></div>
            <button type="button" class="tg-switch ${st.gestureSearch ? 'on' : ''}" data-toggle-setting="gestureSearch" aria-label="Toggle gesture search"></button>
          </div>
          <div class="setting-row">
            <div class="setting-row-copy"><strong>Show word &amp; character count</strong><small>Live counter above editor toolbar</small></div>
            <button type="button" class="tg-switch ${st.showCounts ? 'on' : ''}" data-toggle-setting="showCounts" aria-label="Toggle counters"></button>
          </div>
          <div class="setting-row">
            <div class="setting-row-copy"><strong>Default export format</strong><small>Used by quick export</small></div>
            <select id="tg-default-export" style="background:var(--card-2);border:1px solid var(--line);border-radius:8px;padding:5px 8px;font-size:12.5px;font-weight:600">
              <option value="pdf" ${st.defaultExport === 'pdf' ? 'selected' : ''}>PDF</option>
              <option value="docx" ${st.defaultExport === 'docx' ? 'selected' : ''}>Word</option>
              <option value="md" ${st.defaultExport === 'md' ? 'selected' : ''}>Markdown</option>
              <option value="txt" ${st.defaultExport === 'txt' ? 'selected' : ''}>Text</option>
            </select>
          </div>
        </div>

        <div class="settings-group-label">Data</div>
        <div class="panel-card">
          <button type="button" class="setting-row" style="width:100%;text-align:left" data-action="backup-export">
            <div class="setting-row-copy"><strong>Back up all notes</strong><small>Export JSON archive of folders &amp; notes</small></div>
            <span style="color:var(--blue);font-weight:700">Export</span>
          </button>
          <button type="button" class="setting-row" style="width:100%;text-align:left" data-action="backup-restore">
            <div class="setting-row-copy"><strong>Restore from backup</strong><small>Import TypeGrid JSON backup file</small></div>
            <span style="color:var(--blue);font-weight:700">Import</span>
          </button>
        </div>

        <div class="panel-card" style="padding:4px 14px">
          <button type="button" class="setting-row" style="width:100%;text-align:left" data-action="open-privacy">
            <div class="setting-row-copy"><strong>Privacy &amp; About TypeGrid</strong><small>v1.0.9 (Build 9) · 100% Offline</small></div>
            <span style="color:var(--muted)">&rsaquo;</span>
          </button>
        </div>
      </main>
      ${bottomNavMarkup('settings')}`;
  }

  /* === 09 Privacy & About View === */
  function privacyViewMarkup() {
    return `
      <header class="app-topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn" data-action="back-home" aria-label="Back">${ico('back')}</button>
          <span class="topbar-title">Privacy &amp; about</span>
        </div>
        <span></span>
        <span></span>
      </header>
      <main class="main-scroll">
        <div class="privacy-hero">
          <h2>Your words stay on your device.</h2>
          <p>Even the publisher cannot read a single note.</p>
        </div>
        <div class="settings-group-label">Zero-telemetry commitment</div>
        <div class="panel-card">
          <div class="commitment-row">
            <div class="commitment-ico">${ico('lock')}</div>
            <div><strong style="display:block;font-size:13.5px">No account, no sign-up</strong><small style="color:var(--muted);font-size:12px">Start writing immediately — no emails, passwords, or IDs.</small></div>
          </div>
          <div class="commitment-row">
            <div class="commitment-ico">${ico('shield')}</div>
            <div><strong style="display:block;font-size:13.5px">Zero analytics &amp; tracking</strong><small style="color:var(--muted);font-size:12px">No crash trackers, telemetry beacons, or hidden requests.</small></div>
          </div>
          <div class="commitment-row">
            <div class="commitment-ico">${ico('bolt')}</div>
            <div><strong style="display:block;font-size:13.5px">Works 100% offline</strong><small style="color:var(--muted);font-size:12px">Every feature — search, checkboxes, PDF &amp; DOCX export — runs locally.</small></div>
          </div>
        </div>
        <div class="settings-group-label">About</div>
        <div class="panel-card">
          <div class="setting-row"><div class="setting-row-copy"><strong>Version</strong><small>TypeGrid for Android · 1.0.9 (Build 9)</small></div></div>
          <div class="setting-row"><div class="setting-row-copy"><strong>Creator</strong><small>Yeasin Arafat Sadiq · sadiqtbh.com</small></div><a href="https://sadiqtbh.com" target="_blank">Site ↗</a></div>
          <div class="setting-row"><div class="setting-row-copy"><strong>Source on GitHub</strong><small>Open source · Inspect everything yourself</small></div><a href="https://github.com/sadiqtbh/TypeGrid" target="_blank">GitHub ↗</a></div>
          <div class="setting-row"><div class="setting-row-copy"><strong>100% Free, forever</strong><small>No ads, no subscriptions, no paywalls</small></div></div>
        </div>
      </main>`;
  }

  /* === 06 Drawer + 07 Export Sheet + Overflow + Bottom Nav === */
  function drawerMarkup() {
    if (!ui.drawerOpen) return '';
    const allLive = state.notes.filter(n => !n.archived);
    const archivedCnt = state.notes.filter(n => n.archived).length;
    const pinnedCnt = allLive.filter(n => n.pinned).length;
    const checkCnt = allLive.filter(noteHasChecklist).length;
    const kb = Math.max(1, Math.round(JSON.stringify(state).length / 1024));
    const sizeLbl = kb >= 1024 ? (kb / 1024).toFixed(1) + ' MB' : kb + ' KB';
    const allTags = Array.from(new Set(allLive.flatMap(n => n.tags || []))).slice(0, 12);

    return `
      <div class="drawer-backdrop" data-action="close-drawer"></div>
      <aside class="drawer-panel" aria-label="Navigation drawer">
        <div class="drawer-head">
          <img src="${LOGO_SRC}" alt="">
          <div>
            <strong>TypeGrid</strong>
            <small>${allLive.length} notes · ${sizeLbl} · Stored on device</small>
          </div>
        </div>
        <button type="button" class="drawer-item ${ui.filter === 'All' ? 'active' : ''}" data-filter="All">
          <span class="drawer-item-left">${ico('notes')} All notes</span><span class="drawer-count">${allLive.length}</span>
        </button>
        <button type="button" class="drawer-item ${ui.filter === 'Pinned' ? 'active' : ''}" data-filter="Pinned">
          <span class="drawer-item-left">${ico('pin')} Pinned</span><span class="drawer-count">${pinnedCnt}</span>
        </button>
        <button type="button" class="drawer-item ${ui.filter === 'Checklists' ? 'active' : ''}" data-filter="Checklists">
          <span class="drawer-item-left">${ico('checkSquare')} Checklists</span><span class="drawer-count">${checkCnt}</span>
        </button>
        <button type="button" class="drawer-item ${ui.filter === 'Archive' ? 'active' : ''}" data-filter="Archive">
          <span class="drawer-item-left">${ico('archive')} Archive</span><span class="drawer-count">${archivedCnt}</span>
        </button>
        <button type="button" class="drawer-item ${ui.filter === 'Trash' ? 'active' : ''}" data-filter="Trash">
          <span class="drawer-item-left">${ico('trash')} Trash</span><span class="drawer-count">${state.trash.length}</span>
        </button>

        <div class="drawer-section">
          <span>Folders</span>
          <button type="button" data-action="add-folder" style="color:var(--blue);font-size:12px;font-weight:700">+ New</button>
        </div>
        ${state.folders.map(f => {
          const cnt = allLive.filter(n => n.folder === f).length;
          return `<button type="button" class="drawer-item ${ui.filter === 'Folder:' + f ? 'active' : ''}" data-filter="Folder:${esc(f)}"><span class="drawer-item-left">${ico('folder')} ${esc(f)}</span><span class="drawer-count">${cnt}</span></button>`;
        }).join('')}

        ${allTags.length ? `<div class="drawer-section"><span>Tags</span></div><div class="drawer-tags">${allTags.map(t => `<button type="button" class="tag-badge" data-filter="Tag:${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}

        <div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--line)">
          <button type="button" class="drawer-item" data-nav="settings"><span class="drawer-item-left">${ico('settings')} Settings</span></button>
          <button type="button" class="drawer-item" data-action="open-privacy"><span class="drawer-item-left">${ico('shield')} Privacy &amp; about</span></button>
        </div>
      </aside>`;
  }

  function exportSheetMarkup() {
    if (!ui.exportOpen) return '';
    const n = getActiveNote();
    if (!n) return '';
    const st = countStats(n.bodyText || '');
    const opts = [
      ['pdf', 'PDF', 'Formatted A4, crisp typography'],
      ['docx', 'Word .docx', 'Opens in Word, Docs & LibreOffice'],
      ['md', 'Markdown #', 'Clean headings, **bold** and - [ ] tasks'],
      ['txt', 'Plain text .txt', 'UTF-8, no formatting at all']
    ];
    return `
      <div class="sheet-backdrop" data-action="close-export">
        <div class="bottom-sheet" onclick="event.stopPropagation()">
          <div class="sheet-handle"></div>
          <div class="sheet-header">
            <div>
              <h3>Export note</h3>
              <p>${esc(n.title || 'Untitled note')} · ${st.words} words</p>
            </div>
            <button type="button" class="icon-btn" data-action="close-export" aria-label="Close">${ico('close')}</button>
          </div>
          ${opts.map(([id, title, sub]) => `
            <button type="button" class="export-option ${ui.exportFmt === id ? 'selected' : ''}" data-pick-export="${id}">
              <span class="export-icon-pill ${id}">${id.toUpperCase()}</span>
              <span class="export-opt-text"><strong>${title}</strong><small>${sub}</small></span>
              <span class="radio-circle"></span>
            </button>`).join('')}
          <div class="sheet-toggle-row">
            <span>Include note title as heading</span>
            <button type="button" class="tg-switch ${state.settings.includeExportTitle ? 'on' : ''}" data-toggle-setting="includeExportTitle" aria-label="Include note title"></button>
          </div>
          <button type="button" class="btn-primary-full" data-action="run-export">Save to this device</button>
          <div class="sheet-subnote">Created locally — nothing is uploaded</div>
        </div>
      </div>`;
  }

  function overflowMarkup() {
    if (!ui.overflowOpen) return '';
    if (ui.screen === 'editor') {
      const n = getActiveNote();
      return `
        <div class="overflow-menu" role="menu">
          <button type="button" data-action="toggle-pin">${ico('pin')} ${n?.pinned ? 'Unpin note' : 'Pin note'}</button>
          <button type="button" data-action="share-note">${ico('share')} Share text</button>
          <button type="button" data-action="attach-image">${ico('image')} Attach image</button>
          <button type="button" data-action="dup-note">${ico('plus')} Duplicate note</button>
          <button type="button" data-action="archive-note">${ico('archive')} ${n?.archived ? 'Unarchive' : 'Archive'}</button>
          <button type="button" class="danger" data-action="trash-note">${ico('trash')} Move to trash</button>
        </div>`;
    }
    return `
      <div class="overflow-menu" role="menu">
        <button type="button" data-action="import-files">${ico('folder')} Import .md / .txt</button>
        <button type="button" data-action="cycle-theme">${ico('settings')} Theme: ${esc(state.settings.theme)}</button>
        <button type="button" data-action="open-privacy">${ico('shield')} Privacy &amp; about</button>
      </div>`;
  }

  function bottomNavMarkup(active) {
    const items = [
      ['home', 'notes', 'Notes'],
      ['search', 'search', 'Search'],
      ['folders', 'folder', 'Folders'],
      ['settings', 'settings', 'Settings']
    ];
    return `
      <nav class="bottom-nav" aria-label="Bottom navigation">
        ${items.map(([id, icon, lbl]) => `
          <button type="button" class="${active === id ? 'active' : ''}" data-nav="${id}">
            ${ico(icon)}
            <span>${lbl}</span>
          </button>`).join('')}
      </nav>`;
  }

  /* === Main Render & Event Wiring === */
  function render() {
    applyTheme();
    let content = '';
    if (ui.screen === 'onboarding') content = onboardingMarkup();
    else if (ui.screen === 'editor') content = editorViewMarkup();
    else if (ui.screen === 'search') content = searchViewMarkup();
    else if (ui.screen === 'folders') content = foldersViewMarkup();
    else if (ui.screen === 'settings') content = settingsViewMarkup();
    else if (ui.screen === 'privacy') content = privacyViewMarkup();
    else content = homeViewMarkup();

    const splashMarkup = ui.splashVisible ? `
      <div class="splash-screen" id="tg-splash">
        <span></span>
        <div class="splash-center">
          <div class="splash-icon-box"><img src="${LOGO_SRC}" alt=""></div>
          <h1>TypeGrid</h1>
          <p>Write without friction</p>
        </div>
        <div class="splash-foot">
          <strong>Offline · Private · Free</strong>
          <span>By Yeasin Arafat Sadiq</span>
        </div>
      </div>` : '';

    root.innerHTML = content + drawerMarkup() + islandExpandedMarkup() + overflowMarkup() + exportSheetMarkup() +
      `<div class="toast-pill" ${ui.toastMsg ? '' : 'hidden'}>${esc(ui.toastMsg)}</div>` + splashMarkup;

    attachViewListeners();
  }

  function autoSizeEditorTitle() {
    const el = document.querySelector('.editor-title-input');
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  }

  function insertChecklistRowAfter(refNode, focusNew = true) {
    const row = document.createElement('div');
    row.className = 'tg-check-item';
    row.setAttribute('data-tg-check', '0');
    row.innerHTML = '<span class="tg-check-box" contenteditable="false"></span><span class="tg-check-text"><br></span>';
    const surface = document.querySelector('.editor-surface');
    if (!surface) return;
    if (refNode && refNode.parentNode === surface) {
      refNode.after(row);
    } else {
      surface.appendChild(row);
    }
    if (focusNew) {
      const span = row.querySelector('.tg-check-text');
      const range = document.createRange();
      range.selectNodeContents(span);
      range.collapse(true);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    syncEditorFromDom();
    scheduleSave();
  }

  function applyFormat(fmt) {
    const surface = document.querySelector('.editor-surface');
    if (!surface) return;
    surface.focus();
    if (fmt === 'bold') document.execCommand('bold');
    else if (fmt === 'italic') document.execCommand('italic');
    else if (fmt === 'underline') document.execCommand('underline');
    else if (fmt === 'list') document.execCommand('insertUnorderedList');
    else if (fmt === 'undo') document.execCommand('undo');
    else if (fmt === 'redo') document.execCommand('redo');
    else if (fmt === 'heading') document.execCommand('formatBlock', false, '<h3>');
    else if (fmt === 'quote') document.execCommand('formatBlock', false, '<blockquote>');
    else if (fmt === 'checklist') {
      const sel = window.getSelection();
      let anchorRow = null;
      if (sel && sel.anchorNode) {
        const el = sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement;
        anchorRow = el?.closest('.tg-check-item') || el?.closest('p,div,h3,blockquote');
      }
      insertChecklistRowAfter(anchorRow && anchorRow !== surface ? anchorRow : null, true);
      return;
    }
    syncEditorFromDom();
    scheduleSave();
    updateFmtActiveStates();
  }

  function updateFmtActiveStates() {
    document.querySelectorAll('.fmt-btn[data-fmt]').forEach(btn => {
      const f = btn.dataset.fmt;
      let on = false;
      try {
        if (f === 'bold' || f === 'italic' || f === 'underline') on = document.queryCommandState(f);
        else if (f === 'list') on = document.queryCommandState('insertUnorderedList');
      } catch (_) {}
      btn.classList.toggle('active', on && f === 'bold');
      btn.classList.toggle('soft-active', on && f !== 'bold');
    });
  }

  function attachViewListeners() {
    autoSizeEditorTitle();
    const titleEl = document.querySelector('.editor-title-input');
    const surface = document.querySelector('.editor-surface');

    if (titleEl) {
      titleEl.addEventListener('input', () => {
        autoSizeEditorTitle();
        syncEditorFromDom();
        scheduleSave();
      });
    }

    if (surface) {
      surface.addEventListener('input', () => {
        syncEditorFromDom();
        scheduleSave();
        updateFmtActiveStates();
      });
      surface.addEventListener('keyup', updateFmtActiveStates);
      surface.addEventListener('mouseup', updateFmtActiveStates);
      surface.addEventListener('click', (e) => {
        const box = e.target.closest('.tg-check-box');
        if (box) {
          e.preventDefault();
          const row = box.closest('.tg-check-item');
          if (!row) return;
          const done = !row.classList.contains('is-done');
          row.classList.toggle('is-done', done);
          row.setAttribute('data-tg-check', done ? '1' : '0');
          box.textContent = done ? '✓' : '';
          syncEditorFromDom();
          scheduleSave();
        }
      });
      surface.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const sel = window.getSelection();
          const el = sel?.anchorNode?.nodeType === 1 ? sel.anchorNode : sel?.anchorNode?.parentElement;
          const checkRow = el?.closest('.tg-check-item');
          if (checkRow) {
            e.preventDefault();
            const txt = (checkRow.querySelector('.tg-check-text')?.innerText || '').trim();
            if (!txt) {
              const p = document.createElement('p');
              p.innerHTML = '<br>';
              checkRow.replaceWith(p);
              const r = document.createRange();
              r.selectNodeContents(p);
              r.collapse(true);
              sel.removeAllRanges();
              sel.addRange(r);
              syncEditorFromDom();
              scheduleSave();
            } else {
              insertChecklistRowAfter(checkRow, true);
            }
          }
        }
      });
    }

    const searchBox = document.getElementById('tg-search-box');
    if (searchBox) {
      searchBox.addEventListener('input', (e) => {
        ui.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const sb = document.getElementById('tg-search-box');
        if (sb) { sb.focus(); sb.setSelectionRange(pos, pos); }
      });
    }

    const slider = document.getElementById('tg-font-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        state.settings.fontSize = Number(e.target.value);
        document.documentElement.style.setProperty('--editor-font-size', state.settings.fontSize + 'px');
        render();
      });
    }

    const defExp = document.getElementById('tg-default-export');
    if (defExp) {
      defExp.addEventListener('change', (e) => {
        state.settings.defaultExport = e.target.value;
        ui.exportFmt = e.target.value;
        scheduleSave(true);
      });
    }

    // Gesture search swipe down on Home list
    const homeScroll = document.getElementById('home-scroll');
    if (homeScroll && state.settings.gestureSearch) {
      let startY = 0;
      homeScroll.addEventListener('touchstart', (e) => {
        startY = (homeScroll.scrollTop <= 2 && e.touches[0]) ? e.touches[0].clientY : 0;
      }, { passive: true });
      homeScroll.addEventListener('touchend', (e) => {
        if (startY && e.changedTouches[0] && (e.changedTouches[0].clientY - startY) > 78 && homeScroll.scrollTop <= 2) {
          ui.screen = 'search';
          render();
          setTimeout(() => document.getElementById('tg-search-box')?.focus(), 40);
        }
        startY = 0;
      }, { passive: true });
    }
  }

  /* === Global Delegated Click Handler === */
  root.addEventListener('click', (e) => {
    const actEl = e.target.closest('[data-action]');
    const navEl = e.target.closest('[data-nav]');
    const fltEl = e.target.closest('[data-filter]');
    const noteEl = e.target.closest('[data-open-note]');
    const fmtEl = e.target.closest('[data-fmt]');
    const scopeEl = e.target.closest('[data-search-scope]');
    const pickSearch = e.target.closest('[data-pick-search]');
    const folderEl = e.target.closest('[data-open-folder]');
    const themeEl = e.target.closest('[data-set-theme]');
    const toggleSet = e.target.closest('[data-toggle-setting]');
    const pickExp = e.target.closest('[data-pick-export]');
    const rmImg = e.target.closest('[data-rm-img]');

    if (!e.target.closest('.overflow-menu') && !e.target.closest('[data-action="toggle-overflow"]')) {
      if (ui.overflowOpen) { ui.overflowOpen = false; render(); if (!actEl && !navEl) return; }
    }

    if (fmtEl) { e.preventDefault(); applyFormat(fmtEl.dataset.fmt); return; }
    if (rmImg) {
      const n = getActiveNote();
      if (n && n.images) { n.images.splice(Number(rmImg.dataset.rmImg), 1); scheduleSave(true); render(); }
      return;
    }
    if (pickExp) { ui.exportFmt = pickExp.dataset.pickExport; render(); return; }
    if (toggleSet) {
      const k = toggleSet.dataset.toggleSetting;
      state.settings[k] = !state.settings[k];
      scheduleSave(true);
      render();
      return;
    }
    if (themeEl) { state.settings.theme = themeEl.dataset.setTheme; scheduleSave(true); render(); return; }
    if (folderEl) { ui.filter = 'Folder:' + folderEl.dataset.openFolder; ui.screen = 'home'; render(); return; }
    if (pickSearch) { ui.searchQuery = pickSearch.dataset.pickSearch; render(); return; }
    if (scopeEl) { ui.searchScope = scopeEl.dataset.searchScope; render(); return; }
    if (navEl) {
      if (ui.screen === 'editor') scheduleSave(true);
      ui.screen = navEl.dataset.nav;
      ui.drawerOpen = false;
      ui.overflowOpen = false;
      render();
      if (ui.screen === 'search') setTimeout(() => document.getElementById('tg-search-box')?.focus(), 40);
      return;
    }
    if (fltEl) {
      ui.filter = fltEl.dataset.filter;
      ui.screen = 'home';
      ui.drawerOpen = false;
      render();
      return;
    }
    if (noteEl) {
      const id = noteEl.dataset.openNote;
      if (noteEl.dataset.isTrash) {
        const idx = state.trash.findIndex(x => x.id === id);
        if (idx !== -1 && confirm('Restore this note from Trash?')) {
          const [restored] = state.trash.splice(idx, 1);
          state.notes.unshift(restored);
          ui.filter = 'All';
          scheduleSave(true);
          openNote(restored.id);
          toast('Restored note');
        }
        return;
      }
      if (ui.screen === 'search' && ui.searchQuery.trim()) {
        const q = ui.searchQuery.trim();
        state.recentSearches = [q, ...state.recentSearches.filter(x => x !== q)].slice(0, 6);
        scheduleSave(true);
      }
      openNote(id);
      return;
    }
    if (!actEl) return;

    const a = actEl.dataset.action;
    if (a === 'ob-next') {
      if (ui.obSlide < 2) { ui.obSlide++; render(); }
      else { state.onboarded = true; ui.screen = 'home'; scheduleSave(true); render(); }
    } else if (a === 'ob-skip') {
      state.onboarded = true; ui.screen = 'home'; scheduleSave(true); render();
    } else if (a === 'new-note') {
      createNewNote();
    } else if (a === 'back-home') {
      if (ui.screen === 'editor') { syncEditorFromDom(); scheduleSave(true); }
      ui.screen = 'home';
      ui.islandExpanded = false;
      render();
    } else if (a === 'open-drawer') {
      ui.drawerOpen = true; render();
    } else if (a === 'close-drawer') {
      ui.drawerOpen = false; render();
    } else if (a === 'toggle-grid') {
      state.settings.gridView = !state.settings.gridView; scheduleSave(true); render();
    } else if (a === 'go-search') {
      ui.screen = 'search'; render(); setTimeout(() => document.getElementById('tg-search-box')?.focus(), 40);
    } else if (a === 'clear-search') {
      ui.searchQuery = ''; render(); document.getElementById('tg-search-box')?.focus();
    } else if (a === 'toggle-island') {
      ui.islandExpanded = !ui.islandExpanded; render();
    } else if (a === 'close-island') {
      ui.islandExpanded = false; render();
    } else if (a === 'toggle-overflow') {
      ui.overflowOpen = !ui.overflowOpen; render();
    } else if (a === 'open-export') {
      ui.exportFmt = state.settings.defaultExport || 'pdf';
      ui.exportOpen = true; ui.islandExpanded = false; render();
    } else if (a === 'close-export') {
      ui.exportOpen = false; render();
    } else if (a === 'run-export') {
      syncEditorFromDom();
      const n = getActiveNote();
      ui.exportOpen = false;
      render();
      exportNoteWithFormat(n, ui.exportFmt, state.settings.includeExportTitle);
    } else if (a === 'toggle-pin') {
      const n = getActiveNote();
      if (n) { n.pinned = !n.pinned; n.updatedAt = new Date().toISOString(); scheduleSave(true); render(); toast(n.pinned ? 'Pinned note' : 'Unpinned note'); }
    } else if (a === 'cycle-folder') {
      const n = getActiveNote();
      if (n) {
        const i = Math.max(0, state.folders.indexOf(n.folder));
        n.folder = state.folders[(i + 1) % state.folders.length];
        scheduleSave(true); render(); toast('Moved to ' + n.folder);
      }
    } else if (a === 'cycle-theme') {
      const order = ['system', 'light', 'dark'];
      state.settings.theme = order[(order.indexOf(state.settings.theme) + 1) % 3];
      ui.overflowOpen = false;
      scheduleSave(true); render(); toast('Theme: ' + state.settings.theme);
    } else if (a === 'open-privacy') {
      ui.screen = 'privacy'; ui.drawerOpen = false; ui.overflowOpen = false; render();
    } else if (a === 'share-note') {
      syncEditorFromDom();
      const n = getActiveNote();
      ui.overflowOpen = false; render();
      if (n && window.TypeGridAndroid) {
        window.TypeGridAndroid.shareText(n.title || 'TypeGrid Note', (n.title ? n.title + '\n\n' : '') + (n.bodyText || ''));
      } else if (n && navigator.share) {
        navigator.share({ title: n.title || 'TypeGrid Note', text: n.bodyText || '' }).catch(() => {});
      } else {
        toast('Ready to share');
      }
    } else if (a === 'dup-note') {
      const n = getActiveNote();
      ui.overflowOpen = false;
      if (n) createNewNote({ title: (n.title ? n.title + ' (copy)' : 'Copied note'), bodyHtml: n.bodyHtml, bodyText: n.bodyText, folder: n.folder });
    } else if (a === 'archive-note') {
      const n = getActiveNote();
      ui.overflowOpen = false;
      if (n) {
        n.archived = !n.archived;
        scheduleSave(true);
        ui.screen = 'home';
        render();
        toast(n.archived ? 'Archived note' : 'Restored from archive');
      }
    } else if (a === 'trash-note') {
      const idx = state.notes.findIndex(x => x.id === ui.activeNoteId);
      ui.overflowOpen = false;
      if (idx !== -1) {
        const [removed] = state.notes.splice(idx, 1);
        state.trash.unshift(removed);
        ui.activeNoteId = null;
        ui.screen = 'home';
        scheduleSave(true);
        render();
        toast('Moved to trash');
      }
    } else if (a === 'add-folder') {
      const name = prompt('New folder name:');
      if (name && name.trim()) {
        const clean = name.trim().slice(0, 28);
        if (!state.folders.includes(clean)) { state.folders.push(clean); scheduleSave(true); }
        ui.drawerOpen = false; render(); toast('Created folder ' + clean);
      }
    } else if (a === 'import-files') {
      ui.overflowOpen = false; render();
      document.getElementById('tg-file-input')?.click();
    } else if (a === 'attach-image') {
      ui.overflowOpen = false; render();
      document.getElementById('tg-image-input')?.click();
    } else if (a === 'backup-export') {
      const json = JSON.stringify(state, null, 2);
      if (window.TypeGridAndroid) window.TypeGridAndroid.saveFile('typegrid-backup.json', 'application/json', json, false);
      else downloadBlob(json, 'typegrid-backup.json', 'application/json');
      toast('Exported full backup');
    } else if (a === 'backup-restore') {
      document.getElementById('tg-backup-input')?.click();
    }
  });

  /* === File / Backup / Image Inputs & Native Intents === */
  document.getElementById('tg-file-input')?.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    for (const f of files) {
      const txt = await f.text();
      const title = f.name.replace(/\.[^.]+$/, '');
      createNewNote({ title, bodyText: txt, bodyHtml: textToHtml(txt), folder: 'Work' });
    }
    e.target.value = '';
    toast(`Imported ${files.length} file${files.length === 1 ? '' : 's'}`);
  });

  document.getElementById('tg-backup-input')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      if (parsed && Array.isArray(parsed.notes)) {
        state.notes = parsed.notes.map(normalizeNote);
        state.trash = Array.isArray(parsed.trash) ? parsed.trash.map(normalizeNote) : state.trash;
        if (Array.isArray(parsed.folders)) state.folders = parsed.folders;
        scheduleSave(true);
        ui.screen = 'home';
        render();
        toast('Backup restored');
      }
    } catch (_) { toast('Invalid backup file'); }
    e.target.value = '';
  });

  document.getElementById('tg-image-input')?.addEventListener('change', async (e) => {
    const n = getActiveNote();
    const files = Array.from(e.target.files || []).filter(f => f.type.startsWith('image/'));
    if (!n || !files.length) return;
    for (const f of files) {
      const url = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });
      n.images = n.images || [];
      n.images.push({ name: f.name, url });
    }
    scheduleSave(true); render();
    toast(`Attached ${files.length} image${files.length === 1 ? '' : 's'}`);
    e.target.value = '';
  });

  window.typeGridFlushSave = () => {
    try { if (ui.screen === 'editor') syncEditorFromDom(); writeStateNow(); } catch (_) {}
  };

  window.typeGridOpenIncoming = (raw) => {
    try {
      const d = JSON.parse(raw);
      if (d && typeof d.content === 'string') {
        state.onboarded = true;
        ui.splashVisible = false;
        createNewNote({
          title: (d.name || 'Imported Note').replace(/\.[^.]+$/, ''),
          bodyText: d.content,
          bodyHtml: textToHtml(d.content),
          folder: 'Work'
        });
      }
    } catch (_) {}
  };

  window.typeGridBack = () => {
    if (ui.islandExpanded) { ui.islandExpanded = false; render(); return true; }
    if (ui.exportOpen) { ui.exportOpen = false; render(); return true; }
    if (ui.overflowOpen) { ui.overflowOpen = false; render(); return true; }
    if (ui.drawerOpen) { ui.drawerOpen = false; render(); return true; }
    if (ui.screen === 'privacy') { ui.screen = 'settings'; render(); return true; }
    if (ui.screen === 'editor' || ui.screen === 'search' || ui.screen === 'folders' || ui.screen === 'settings') {
      if (ui.screen === 'editor') { syncEditorFromDom(); scheduleSave(true); }
      ui.screen = 'home';
      render();
      return true;
    }
    return false;
  };

  window.addEventListener('beforeunload', () => window.typeGridFlushSave());
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  }

  /* === Boot === */
  readNativeState();
  ui.exportFmt = state.settings.defaultExport || 'pdf';
  ui.screen = state.onboarded ? 'home' : 'onboarding';
  render();

  if (window.TypeGridAndroid) {
    try {
      const payload = window.TypeGridAndroid.consumeStartupPayload();
      if (payload) window.typeGridOpenIncoming(payload);
    } catch (_) {}
  }

  setTimeout(() => {
    ui.splashVisible = false;
    const sp = document.getElementById('tg-splash');
    if (sp) {
      sp.classList.add('is-hidden');
      setTimeout(() => sp.remove(), 300);
    }
  }, 550);
})();
