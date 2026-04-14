var DEVICE = DEVICE || {},
  DEVICE = {
    isSp: !1,
    isIos: !1,
    isAndroid: !1,
    isTablet: !1,
    isPc: !1,
    isIe11: !1,
    isEdge: !1,
    isSafariPc: !1,
    isFirefox: !1,
    isChrome: !1,
  },
  ua = navigator.userAgent.toLowerCase(),
  ver = navigator.appVersion.toLowerCase();
-1 != ua.indexOf("ipod") || -1 != ua.indexOf("iphone")
  ? ((DEVICE.isSp = !0),
    (DEVICE.isIos = !0),
    document.getElementsByTagName("body")[0].classList.add("isSp"),
    document.getElementsByTagName("body")[0].classList.add("isIos"))
  : -1 != ua.indexOf("android") && -1 != ua.indexOf("mobile")
  ? ((DEVICE.isSp = !0),
    (DEVICE.isAndroid = !0),
    document.getElementsByTagName("body")[0].classList.add("isSp"),
    document.getElementsByTagName("body")[0].classList.add("isAndorid"))
  : -1 < ua.indexOf("ipad") ||
    (-1 < ua.indexOf("macintosh") && "ontouchend" in document)
  ? (document.getElementsByTagName("body")[0].classList.add("isTablet"),
    document.getElementsByTagName("body")[0].classList.add("isIos"),
    (DEVICE.isIos = !0),
    (DEVICE.isTablet = !0))
  : 0 < ua.indexOf("android")
  ? (document.getElementsByTagName("body")[0].classList.add("isTablet"),
    document.getElementsByTagName("body")[0].classList.add("isAndorid"),
    (DEVICE.isTablet = !0))
  : ((DEVICE.isPc = !0),
    document.getElementsByTagName("body")[0].classList.add("isPc"),
    -1 !== ua.indexOf("edge")
      ? ((DEVICE.isEdge = !0),
        document.getElementsByTagName("body")[0].classList.add("isEdge"))
      : -1 !== ua.indexOf("trident/7")
      ? ((DEVICE.isIe11 = !0),
        document.getElementsByTagName("body")[0].classList.add("isIe11"))
      : -1 !== ua.indexOf("safari") && -1 === ua.indexOf("chrome")
      ? ((DEVICE.isSafariPc = !0),
        document.getElementsByTagName("body")[0].classList.add("isSafariPc"))
      : -1 !== ua.indexOf("firefox")
      ? ((DEVICE.isFirefox = !0),
        document.getElementsByTagName("body")[0].classList.add("isFirefox"))
      : -1 !== ua.indexOf("chrome") &&
        ((DEVICE.isChrome = !0),
        document.getElementsByTagName("body")[0].classList.add("isChrome")));
