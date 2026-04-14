((SOUND_CONTROL = function (e) {
  this.create(e);
}).prototype = {
  constructor: SOUND_CONTROL,
  create: function (e) {
    var i = {
        bgmBtn: $("[data-bgm]"),
        isSP_Enable_Bgm: !1,
        isSP_Enable_Se: !1,
        bgmVolume: 1,
        bgmLoopType: "single",
        isRandom: !1,
        isBgmControl: !1,
        isBgmPause: !1,
        nowBgmID: 0,
        isNotControlButton: !1,
        loadTrigger: "",
        loadFirstTrigger: "",
        loadTriggerWheel: !1,
        bgmBefore: function () {},
        bgmEnded: function () {},
        seBefore: function () {},
        seEnded: function () {},
        bgmLoadEnded: function () {},
      },
      i = $.extend(i, e);
    (this.bgmBtn = i.bgmBtn),
      (this.isSP_Enable_Bgm = i.isSP_Enable_Bgm),
      (this.isSP_Enable_Se = i.isSP_Enable_Se),
      (this.isBgmPause = i.isBgmPause),
      (this.isNotControlButton = i.isNotControlButton),
      (this.nowBgmID = i.nowBgmID),
      (this.bgmElem = []),
      (this.bgmObj = []),
      (this.bgmLoopType = i.bgmLoopType),
      (this.bgmLoopType = i.bgmLoopType),
      (this.bgmVolume = i.bgmVolume),
      (this.se = {}),
      (this.loadingAudio = 0),
      (this.allLoaded = !1),
      (this.isBgmControl = i.isBgmControl),
      (this.loadTrigger = i.loadTrigger),
      (this.loadFirstTrigger = i.loadFirstTrigger),
      (this.loadTriggerWheel = i.loadTriggerWheel),
      (this.seVolume = i.seVolume),
      (this.bgmBefore = i.bgmBefore),
      (this.bgmEnded = i.bgmEnded),
      (this.seBefore = i.seBefore),
      (this.seEnded = i.seEnded),
      (this.bgmLoadEnded = i.bgmLoadEnded),
      (this.initialized = !1),
      this.init();
  },
}),
  (SOUND_CONTROL.prototype.init = function () {
    var e = this,
      i = navigator.userAgent.toLowerCase();
    if (
      ((-1 == i.indexOf("ipad") &&
        -1 == i.indexOf("iphone") &&
        -1 == i.indexOf("android")) ||
        (e.isSP = !0),
      !e.isSP_Enable_Bgm && !e.isSP_Enable_Se && e.isSP)
    )
      return !1;
    0 < e.loadTrigger.length
      ? e.loadTrigger.on("click", function () {
          if (this.initialized) return !1;
          (this.initialized = !0),
            0 < e.loadFirstTrigger.length && e.loadFirstTrigger.off(),
            e.allLoaded || e.loadAudio();
        })
      : e.loadAudio();
  }),
  (SOUND_CONTROL.prototype.loadAudio = function () {
    var e = this;
    if ((e.isSP_Enable_Bgm || !e.isSP) && (g = $("[data-bgm]").data("bgm")))
      for (var i = g.length, t = 0; t < i; t++)
        ((l = new Audio()).src = g[t]),
          (!DEVICE.isIos && !DEVICE.isSafariPc) ||
            (-1 === g[t].indexOf("bgm002") && -1 === g[t].indexOf("bgm003")) ||
            (l.src = g[t].replace(".mp3", "_safari.mp3")),
          (e.bgmObj[t] = l),
          "all" == e.bgmLoopType || "none" == e.bgmLoopType
            ? (e.bgmObj[t].loop = !1)
            : (e.bgmObj[t].loop = !0),
          (e.bgmObj[t].volume = e.bgmVolume),
          e.bgmObj[t].load(),
          (e.bgmObj[t].title = ""),
          e.loadingAudio++,
          (e.bgmObj[t].oncanplay = function () {
            e.loadComplete(), e.registVisibilityEvents();
          });
    if (e.isSP_Enable_Se || !e.isSP) {
      var o = $("[data-se]"),
        s = o.length,
        n = 0;
      if (o)
        for (var a = 0; a < s; a++) {
          var g,
            i = (g = o.eq(a).data("se")).length;
          o.eq(a).attr({ "data-se-id": n }),
            (e.se[n] = { seID: "", seObj: "", seElem: "", sePlaying: !1 });
          for (var l, t = 0; t < i; t++)
            ((l = new Audio()).src = g[t]),
              (e.se[n] = { seID: n, seObj: l, seElem: o.eq(a) }),
              (e.se[n].seObj.volume = 1),
              e.se[n].seObj.load(),
              (e.se[n].seObj.title = ""),
              e.loadingAudio++,
              (e.se[n].seObj.oncanplay = function () {
                e.loadComplete();
              }),
              n++;
        }
    }
  }),
  (SOUND_CONTROL.prototype.loadComplete = function () {
    var e = this;
    e.allLoaded ||
      (e.loadingAudio--,
      e.loadingAudio <= 0 &&
        ((e.loadingAudio = 0),
        (e.allLoaded = !0),
        e.bgmReady(),
        e.seReady(),
        e.bgmLoadEnded(),
        e.allLoadComplete()));
  }),
  (SOUND_CONTROL.prototype.bgmPlay = function (e) {
    var i = this;
    if (((i.isBgmPause = !1), !i.isSP_Enable_Bgm && i.isSP)) return !1;
    var t = i.nowBgmID;
    (t = 0 <= e ? e : t) != i.nowBgmID &&
      (i.bgmObj[i.nowBgmID].pause(), (i.nowBgmID = t)),
      i.bgmBefore(),
      i.bgmButtonPlaying(),
      i.bgmObj[t].play();
  }),
  (SOUND_CONTROL.prototype.bgmPause = function (e) {
    var i = this;
    e || (i.isBgmPause = !0), i.bgmButtonPause(), i.bgmObj[i.nowBgmID].pause();
  }),
  (SOUND_CONTROL.prototype.setBgmPosition = function (e) {
    this.bgmObj[this.nowBgmID].currentTime = e;
  }),
  (SOUND_CONTROL.prototype.changeBgmVolume = function (e, i, t, o, s) {
    var n = this;
    n.isBgmPause ||
      (o || (n.bgmVolume = e),
      $(n.bgmObj[n.nowBgmID])
        .delay(t)
        .stop()
        .animate({ volume: e }, i, function () {
          s && s();
        }));
  }),
  (SOUND_CONTROL.prototype.bgmButtonPause = function () {
    this.bgmBtn.find(".header-audio-play") &&
      this.bgmBtn.removeClass("js--play");
  }),
  (SOUND_CONTROL.prototype.bgmButtonPlaying = function () {
    this.bgmBtn.find(".header-audio-play") && this.bgmBtn.addClass("js--play");
  }),
  (SOUND_CONTROL.prototype.bgmReady = function (e) {
    for (var i = this, t = i.bgmObj.length, o = 0; o < t; o++)
      i.bgmObj[o].onended = function () {
        "all" == i.bgmLoopType
          ? (i.nowBgmID++,
            i.nowBgmID > i.bgmObj.length - 1 && (i.nowBgmID = 0),
            i.bgmPlay())
          : "none" == i.bgmLoopType && i.bgmButtonPause(),
          i.bgmEnded();
      };
    i.bgmBtn.on("click", function (e) {
      e.preventDefault(),
        i.isBgmPause ? ((i.isBgmPause = !1), i.bgmPlay()) : i.bgmPause();
    }),
      i.isBgmPause || i.bgmPlay();
  }),
  (SOUND_CONTROL.prototype.seReady = function (e) {
    for (var i = this, t = i.se, o = Object.keys(t).length, s = 0; s < o; s++)
      (t[s].seObj.seID = s),
        (t[s].seObj.onended = function () {
          var e = this.seID;
          i.sePlayEnd(e);
        }),
        t[s].seElem.on("click", function (e) {
          e.preventDefault(),
            (e = $(this).attr("data-se-id")),
            i.se[e].sePlaying
              ? (i.stopSE(e), i.sePlayEnd(e))
              : ((!i.isSP_Enable_Bgm && i.isSP) ||
                  (i.isBgmControl && i.changeBgmVolume(0.1, 0, !1)),
                i.sePlay(e));
        });
  }),
  (SOUND_CONTROL.prototype.sePlay = function (e) {
    var i,
      t = this;
    if (t.isBgmPause) return !1;
    (t.se[e].sePlaying = !0),
      t.seBefore(),
      0 < t.se[e].seElem.find("img").length &&
        -1 != (i = t.se[e].seElem.find("img").attr("src")).indexOf("_pause") &&
        ((i = i.replace("_pause", "_playing")),
        t.se[e].seElem.find("img").attr({ src: i })),
      t.se[e].seObj.play();
  }),
  (SOUND_CONTROL.prototype.sePlayEnd = function (e) {
    var i,
      t = this;
    if (
      ((t.se[e].sePlaying = !1),
      t.seEnded(),
      0 < t.se[e].seElem.find("img").length &&
        -1 !=
          (i = t.se[e].seElem.find("img").attr("src")).indexOf("_playing") &&
        ((i = i.replace("_playing", "_pause")),
        t.se[e].seElem.find("img").attr({ src: i })),
      !t.isSP_Enable_Bgm && t.isSP)
    )
      return !1;
    t.isBgmControl && t.changeBgmVolume(t.bgmVolume, 1e3, 400);
  }),
  (SOUND_CONTROL.prototype.stopSE = function (e) {
    (this.se[e].sePlaying = !1),
      (this.se[e].seObj.currentTime = 0),
      this.se[e].seObj.pause();
  }),
  (SOUND_CONTROL.prototype.stopOtherSE = function (e) {
    for (var i = this.se, t = Object.keys(i).length, o = 0; o < t; o++)
      e &&
        o != e &&
        ((i[o].sePlaying = !1),
        (i[o].seObj.currentTime = 0),
        i[o].seObj.pause());
  }),
  (SOUND_CONTROL.prototype.stopAllSE = function (e) {
    for (var i = this.se, t = Object.keys(i).length, o = 0; o < t; o++)
      (i[o].sePlaying = !1), (i[o].seObj.currentTime = 0), i[o].seObj.pause();
  }),
  (SOUND_CONTROL.prototype.allLoadComplete = function () {
    this.isBgmPause || this.isNotControlButton || this.bgmPlay();
  }),
  (SOUND_CONTROL.prototype.registVisibilityEvents = function () {
    var e = this;
    document.addEventListener("visibilitychange", function () {
      0 < e.bgmObj.length &&
        ("hidden" === document.visibilityState
          ? (!e.isNotControlButton && e.isBgmPause) ||
            e.bgmObj[e.nowBgmID].pause()
          : "visible" !== document.visibilityState ||
            (!e.isNotControlButton && e.isBgmPause) ||
            e.bgmPlay([e.nowBgmID]));
    });
  });
