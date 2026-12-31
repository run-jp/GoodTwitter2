// ==UserScript==
// @name          GoodTwitter2 (test)
// @version       1.0.0-beta.6-run.2026.12.30.01-test.013
// @author        schwarzkatz
// @description   A try to make Twitter look good again.
// @license       MIT
// @homepage      https://github.com/run-jp/GoodTwitter2
// @run-at        document-body
// @grant         GM_addElement
// @grant         GM_addStyle
// @grant         GM_getResourceText
// @grant         GM_getValue
// @grant         GM_info
// @grant         GM_setValue
// @grant         GM_xmlhttpRequest
// @match         https://twitter.com/*
// @match         https://x.com/*
// @exclude       https://twitter.com/*/privacy
// @exclude       https://twitter.com/*/tos
// @exclude       https://twitter.com/account/access
// @exclude       https://twitter.com/i/cards/*
// @exclude       https://twitter.com/i/release_notes
// @exclude       https://twitter.com/i/tweetdeck
// @exclude       https://x.com/*/privacy
// @exclude       https://x.com/*/tos
// @exclude       https://x.com/account/access
// @exclude       https://x.com/i/cards/*
// @exclude       https://x.com/i/release_notes
// @exclude       https://x.com/i/tweetdeck
// @connect       api.twitter.com
// @connect       api.x.com
// @resource      emojiRegex https://raw.githubusercontent.com/Bl4Cc4t/GoodTwitter2/master/data/emoji-regex.txt
// @updateURL     https://raw.githubusercontent.com/run-jp/GoodTwitter2/test-builds/goodtwitter2.test.user.js
// @downloadURL   https://raw.githubusercontent.com/run-jp/GoodTwitter2/test-builds/goodtwitter2.test.user.js
// ==/UserScript==

(() => { window.i18n = {
    "ja": {
        "composeNewTweet": "ツイートする",
        "contentWarningNudity": "ヌード",
        "contentWarningViolence": "暴力的",
        "contentWarningSensitiveContent": "センシティブな内容",
        "joinDate": "$date$からTwitterを利用しています",
        "moreTweets": "もっと見つける",
        "navBookmarks": "ブックマーク",
        "navCommunities": "コミュニティ",
        "navMessages": "メッセージ",
        "navExplore": "話題を検索",
        "navSearch": "検索",
        "navHome": "ホーム",
        "navLists": "リスト",
        "navNotifications": "通知",
        "navProfile": "プロフィール",
        "navLogout": "ログアウト",
        "navSettings": "設定",
        "statsFollowers": "フォロワー",
        "statsFollowing": "フォロー中",
        "statsLikes": "いいね",
        "statsMoments": "モーメント",
        "statsTweets": "ツイート",
        "topics": "トピック",
        "translateTweet": "ツイートを翻訳",
        "users": "アカウント",
        "uiIndicatorNew": "新UI",
        "settingNotOnNewUi": "新UIでは未対応",
        "linkCardDestination": "↗ $domain$ へ",
        "uiIndicatorOld": "旧UI",
        "bornDate": "誕生日: $date$",
        "bornYear": "誕生年: $year$",
        "favorite": "お気に入り",
        "favorites": "お気に入り",
        "followedBy0": "フォローしている人にフォロワーはいません",
        "followedBy1": "$p1$さんにフォローされています",
        "followedBy2": "$p1$さんと$p2$さんにフォローされています",
        "followedBy3": "$p1$さん、$p2$さん、$p3$さんにフォローされています",
        "followedBy4Plus": "フォローしている$p1$さん、$p2$さん、他$nr$人にフォローされています",
        "translatedTweetInfo": "$lang$からの翻訳",
        "showOriginal": "原文を表示",
        "updatedInfo": "バージョン$version$に更新完了しました！",
        "updatedInfoChangelog": "更新履歴",
        "settingsHeaderTimeline": "タイムライン",
        "settingsHeaderSidebars": "サイドバー",
        "panelCenter": "中央パネル",
        "panelCenterTimeline": "中央パネル (タイムライン)",
        "panelCenterProfile": "中央パネル (プロフィールページ)",
        "panelRight": "右パネル",
        "settingsHeaderGlobalLook": "全体的な見た目",
        "settingsHeaderOther": "その他",
        "forceLatest": "ホームを開いたとき、いつも「フォロー中」タブを表示する",
        "forceLatestDesc": "x.com は最後に見ていたタブを開きますが、この設定をオンにすると、前回「おすすめ」を見ていても「フォロー中」を開きます。",
        "forceAllNotifications": "通知を開いたとき、いつも「すべて」タブを表示する",
        "forceAllNotificationsDesc": "x.com は最後に見ていたタブを開きますが、この設定をオンにすると、前回「@ツイート」を見ていても「すべて」を開きます。",
        "biggerPreviews": "縦長の画像を大きく表示する",
        "biggerPreviewsDesc": "縦長の画像は通常、高さを抑えて小さめに表示されます。この設定をオンにすると、画像全体を横幅いっぱいに表示します。(画像が1枚だけのツイートが対象です)",
        "hideTranslateTweetButton": "手動翻訳のボタンを非表示にする",
        "hideTranslateTweetButtonDesc": "この設定は、外国語ツイートの「自動翻訳機能」を使わない人向けの設定です。自動翻訳を使う人は無視してください。\n\n[この設定の解説]\nX は外国語のツイートを自動翻訳しますが、言語ごとに自動翻訳をオフ(手動翻訳)にできます。\n\n※ 自動翻訳の切り替え方法 : 訳されたツイートの「原文を表示」の横にある歯車から設定できます\n\n自動翻訳をオフにした言語のツイートには、手動で翻訳するための「ツイートを翻訳」ボタンが表示されます。\n\nこのチェックボックスをオンにすると、このボタンを隠します。\n(自動で訳されたツイートの「原文を表示」は隠しません)",
        "tweetIconsPullLeft": "ツイート下部のアイコンを左に寄せる",
        "hideTweetGrokIcon": "ツイートの Grok アイコンを非表示にする",
        "hideTweetGrokIconDesc": "ツイートの下や右上に出る、Grok にツイートの解説を頼むアイコンを非表示にします。",
        "showMediaWithContentWarnings": "コンテンツ警告のあるメディアを常に表示する",
        "showMediaWithContentWarningsDesc": "「センシティブな内容」などで非表示の画像や動画を、「表示」を押さなくても表示します。オンにすると、表示対象の種類を選べます。",
        "hideTweetAnalytics": "ツイート下部のアナリティクス(インプレッション数)を非表示にする",
        "hideMoreTweets": "ツイートページの「もっと見つける」を非表示にする",
        "hideMoreTweetsDesc": "ツイートを開くと、返信の下に「もっと見つける」という見出しが出て、返信ではないおすすめのツイートが並ぶことがあります。この設定をオンにすると、この欄を丸ごと非表示にします。",
        "highlightLinkCards": "外部リンク画像を目立たせる",
        "highlightLinkCardsDesc": "外部リンク画像(押すと外部のサイトが開く画像)の角を直角にして色付きの枠を付け、「〜から」などのサイト名を「↗ 〜 へ」と行き先がわかる表示にします。写真と見分けやすくなります。",
        "stickySidebars": "スクロールしても左右のサイドバーを常に表示する",
        "stickySidebarsDesc": "オフにすると、左右のサイドバーもタイムラインと一緒にスクロールします。",
        "smallSidebars": "左右のサイドバーをコンパクトにする(幅350px→290px)",
        "smallSidebarsDesc": "ウィンドウの幅が少し狭くても、左右のサイドバーが両方表示されるようになります。",
        "hideTrends": "トレンドを非表示にする",
        "leftTrends": "トレンドを左に表示する",
        "leftTrendsDesc": "トレンドを左サイドバーに表示します。",
        "leftSidebarOnly": "右サイドバーの項目をすべて左サイドバーに移す",
        "leftSidebarOnlyDesc": "「本日のニュース」やおすすめユーザーなどを、左サイドバーのプロフィールの下に並べます。右サイドバーはなくなり、左サイドバーと中央パネルの2列になります。",
        "legacyProfile": "プロフィールページを昔の Twitter のレイアウトにする",
        "legacyProfileDesc": "ヘッダー画像を画面の横幅いっぱいに表示し、そのすぐ下にツイート数、フォロー中、フォロワーの数を並べます。名前や自己紹介は左側に移ります。",
        "squareAvatars": "プロフィール画像を四角く表示する",
        "squareAvatarsDesc": "丸いプロフィール画像(アイコン)を、角が少し丸い四角にします。プロフィールページだけでなく、タイムライン、個別のツイートでも変わります。",
        "profileMediaRedirect": "プロフィールを開いたとき、最初に「メディア」タブを表示する",
        "profileMediaRedirectDesc": "プロフィールページは、通常は「ポスト」タブが最初に開きます。この設定をオンにすると、画像や動画が並ぶ「メディア」タブが最初に開きます。開いている間は、タブの名前が「画像」や「動画」に変わります。もう一度押すと、画像と動画などを切り替えられます。",
        "widerMain": "中央パネルの幅を広げる",
        "widerMainDesc": "ツイートが並ぶ中央パネルの幅を、ピクセル単位で入力してください (通常は600、おすすめは700〜1000くらい)。ウィンドウの幅が足りないときは、左右のサイドバーと並べて収まる幅までになります。",
        "hideFollowSuggestions": "おすすめユーザーを非表示にする",
        "hideFollowSuggestionsDesc": "オンにすると、非表示にする場所 (中央パネル、右パネル) と項目を選べます。",
        "hideFollowSuggestionsBox": "項目 $type$ 場所 $location$",
        "hideRelevantPeople": "関連性の高いユーザーを非表示にする",
        "hideRelevantPeopleDesc": "ニュースやツイートを開いたときに出る「関連性の高いユーザー」(「関連性の高いアカウント」) を非表示にします。オンにすると、非表示にする場所 (中央パネル、右パネル) を選べます。",
        "font": "表示フォント",
        "fontDesc": "x.com 全体の表示フォントを選びます。「x.com が指定するフォントから変更しない」以外は、旧UIと新UIで同じフォントになります。",
        "fontClassic": "従来の GoodTwitter2 と同じフォント",
        "fontBrowser": "Webブラウザのゴシック体フォント (sans-serif)",
        "fontOriginal": "x.com が指定するフォントから変更しない",
        "fontCustom": "任意のフォント (OSにインストールされているフォント名を入力)",
        "fontStroke": "文字を太くする",
        "fontStrokeDesc": "文字の輪郭を太らせる幅を、ピクセル単位で入力してください (0.1〜1 くらい)。どのフォントでも、少しずつ調整できます。",
        "colorOverride": "カスタムカラーを使用する",
        "colorOverrideDesc": "リンクやボタンなどの表示色を変更できます。チェックボックスをオンにして、表示色を選択してください。",
        "hideAds": "広告を非表示",
        "hideAdsDesc": "タイムライン、返信、トレンドに出る広告(「広告」「プロモーション」と書かれたもの)と、右サイドバーの上に出る x.com 自身の宣伝を非表示にします。x.com を開いた直後に有料プランの案内が画面いっぱいに出たときは、自動で閉じます。すべての広告を消せるわけではなく、表示されたまま残ることもあります。",
        "hideGrokChatButtons": "Grok とチャットのボタンを非表示にする",
        "hideGrokChatButtonsDesc": "画面の右下に出る Grok とチャットのボタンを非表示にします。",
        "rosettaIcons": "ツイートのアイコンを昔のデザインにする",
        "rosettaIconsDesc": "返信、リツイート、いいねなどのアイコンが、2017年以前の Twitter のデザインになります。",
        "favoriteLikes": "「いいね」のハートを、昔の「お気に入り」の星にする",
        "favoriteLikesDesc": "ツイートの下のハートのアイコンが星に変わり、押すと黄色になります。変わるのはアイコンだけで、「いいね」という言葉はそのままです。",
        "birdIcon": "X のロゴの代わりに Twitter の鳥アイコンを表示する",
        "birdIconDesc": "ブラウザのタブに出るx.comのアイコン(favicon)も、鳥に変わります。",
        "updateNotifications": "GoodTwitter2の更新後に「更新完了」のお知らせを表示する",
        "updateNotificationsDesc": "GoodTwitter2が新しいバージョンに更新されると、サイドバーに更新履歴へのリンク付きのお知らせを表示します。「×」を押すと、次の更新まで表示されません。",
        "expandTcoShortlinks": "t.co のリンクを、実際のリンク先のURLに置き換える",
        "expandTcoShortlinksDesc": "ツイートなどにあるリンクは、どこに飛ばされるかわからない短縮URL(t.co)になっています。この設定をオンにすると、リンクにマウスを重ねたときに、実際のリンク先のURLが表示されるようになります。クリックしたときも、t.co を通らずに直接開きます。"
    },
    "es": {
        "composeNewTweet": "Twittear",
        "contentWarningNudity": "Desnudez",
        "contentWarningViolence": "Violencia",
        "contentWarningSensitiveContent": "Contenido delicado",
        "joinDate": "Se unió en $date$",
        "moreTweets": "Más Tweets",
        "navBookmarks": "Guardados",
        "navCommunities": "Comunidades",
        "navMessages": "Mensajes",
        "navExplore": "Explorar",
        "navSearch": "Buscar",
        "navHome": "Inicio",
        "navLists": "Listas",
        "navNotifications": "Notificaciones",
        "navProfile": "Perfil",
        "navSettings": "Configuración",
        "statsFollowers": "Seguidores",
        "statsFollowing": "Siguiendo",
        "statsLikes": "Me gusta",
        "statsMoments": "Momentos",
        "statsTweets": "Tweets",
        "topics": "Temas",
        "translateTweet": "Traducir Tweet",
        "users": "Usuarios",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Fecha de nacimiento: $date$",
        "bornYear": "Fecha de nacimiento: $year$",
        "favorite": "Favorito",
        "favorites": "Favoritos",
        "followedBy0": "Ninguno de tus seguidores te sigue",
        "followedBy1": "Seguido por $p1$",
        "followedBy2": "Seguido por $p1$ y $p2$",
        "followedBy3": "Seguido por $p1$, $p2$ y $p3$",
        "followedBy4Plus": "Seguido por $p1$, $p2$ y otros $nr$ a quienes tú sigues",
        "translatedTweetInfo": "Traducido del $lang$ por $source$",
        "updatedInfo": "¡Actualizado a $version$!",
        "updatedInfoChangelog": "Lista de cambios",
        "settingsHeaderTimeline": "Cronología",
        "settingsHeaderSidebars": "Barras laterales",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Apariencia general",
        "settingsHeaderOther": "Otros",
        "forceLatest": "Forzar \"Tweets más recientes\"",
        "forceLatestDesc": "Al activar el modo \"Tweets más recientes\" en Twitter, no se mantiene en ese modo. Tras activar este ajuste, la página cambiará automáticamente el modo de \"Tweets más recientes\".",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Previsualizaciones de imágenes más grandes",
        "biggerPreviewsDesc": "Las imágenes más largas de algunos tweets se muestran en toda su longitud.",
        "hideTranslateTweetButton": "Ocultar el botón de \"Traducir Tweet\"",
        "tweetIconsPullLeft": "Agrupar los botones de interacción de los tweets a la izquierda",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Mostrar siempre los contenidos con advertencia",
        "hideTweetAnalytics": "Ocultar el contador de vistas de los tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Fijar las barras laterales",
        "smallSidebars": "Hacer las barras laterales pequeñas",
        "smallSidebarsDesc": "Las barras laterales será 290px en lugar de 350px de ancho.",
        "hideTrends": "Ocultar las Tendencias",
        "leftTrends": "Barra lateral de Tendencias hacia la izquierda",
        "leftTrendsDesc": "Muestra las tendencias de la barra lateral hacia la izquierda.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Diseño Clásico de Perfil",
        "squareAvatars": "Avatares Cuadrados",
        "profileMediaRedirect": "Redireccionar a \"Fotos y videos\" del perfil al visitar un perfil",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Ocultar \"A quién seguir\"",
        "hideFollowSuggestionsBox": "Ocultar $type$ de $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Utilizar un color personalizado",
        "colorOverrideDesc": "Establece un color personalizado para sustituir el predeterminado.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Iconos de Rosetta",
        "rosettaIconsDesc": "Utiliza los iconos \"Rosetta\" previo a 2017",
        "favoriteLikes": "Reemplazar los \"Me gusta\" por \"Favoritos\" (por ahora solamente iconos)",
        "birdIcon": "Mostrar el icono normal de Twitter en vez de un icono personalizado o temático",
        "updateNotifications": "Notificaciones de actualización de GoodTwitter 2",
        "expandTcoShortlinks": "Expandir enlaces abreviados de t.co"
    },
    "zh-Hant": {
        "composeNewTweet": "推文",
        "contentWarningNudity": "色情內容",
        "contentWarningViolence": "暴力內容",
        "contentWarningSensitiveContent": "敏感內容",
        "joinDate": "已加入 $date$",
        "moreTweets": "更多推文",
        "navBookmarks": "書籤",
        "navCommunities": "社群",
        "navMessages": "訊息",
        "navExplore": "探索",
        "navSearch": "搜尋",
        "navHome": "首頁",
        "navLists": "列表",
        "navNotifications": "通知",
        "navProfile": "個人資料",
        "navSettings": "設定",
        "statsFollowers": "跟隨者",
        "statsFollowing": "正在跟隨",
        "statsLikes": "喜歡的內容",
        "statsMoments": "新聞",
        "statsTweets": "推文",
        "topics": "主題",
        "translateTweet": "翻譯推文",
        "users": "使用者",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "出生於 $date$",
        "bornYear": "出生於 $year$",
        "favorite": "喜歡",
        "favorites": "喜歡",
        "followedBy0": "未被任何你所跟隨的人跟隨",
        "followedBy1": "被 $p1$ 跟隨",
        "followedBy2": "被 $p1$ 與 $p2$ 跟隨",
        "followedBy3": "被 $p1$、$p2 與 $p3$ 跟隨",
        "followedBy4Plus": "被 $p1$、$p2 與其他 $nr$ 人跟隨",
        "translatedTweetInfo": "由 $source$ 從 $lang$ 翻譯",
        "updatedInfo": "更新了 $version$!",
        "updatedInfoChangelog": "更新日誌",
        "settingsHeaderTimeline": "時間軸",
        "settingsHeaderSidebars": "側邊欄",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "全域外觀",
        "settingsHeaderOther": "其他",
        "forceLatest": "強制最新貼文模式",
        "forceLatestDesc": "最新貼文模式不再是永久啟用的。啟用這個選項後網站會自動切換回最新貼文模式",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "更大的圖片預覽",
        "biggerPreviewsDesc": "長的圖片在推文內顯示完整的高度",
        "hideTranslateTweetButton": "隱藏翻譯此推文按鈕",
        "tweetIconsPullLeft": "將推文互動按鈕移至左側",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "總是顯示敏感內容媒體警告",
        "hideTweetAnalytics": "隱藏推文統計資料",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "固定側邊欄",
        "smallSidebars": "小的側邊欄",
        "smallSidebarsDesc": "使用 290px 的側邊欄 (預設 350px) ",
        "hideTrends": "隱藏流行趨勢",
        "leftTrends": "側邊欄流行趨勢",
        "leftTrendsDesc": "在左側邊欄顯示流行趨勢",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "舊版個人資料外觀",
        "squareAvatars": "方形頭像",
        "enableQuickBlock": "啟用快速封鎖",
        "enableQuickBlockDesc": "在「跟隨」按鈕上停留三秒鐘以封鎖該使用者",
        "profileMediaRedirect": "在查看個人資料時自動導向至 /media",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "隱藏跟隨誰",
        "hideFollowSuggestionsBox": "從 $location$ 中隱藏 $type",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "使用自訂顏色",
        "colorOverrideDesc": "使用自訂的顏色以複寫預設顏色。",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "羅塞塔圖示",
        "rosettaIconsDesc": "使用 2017 年前舊款的羅賽塔圖示",
        "favoriteLikes": "以星號取代愛心圖示",
        "birdIcon": "顯示正常推特圖示而不是 2010 年所推出的特別版迷因款式",
        "updateNotifications": "GoodTwitter 2 更新通知",
        "expandTcoShortlinks": "擴展 t.co 短連結"
    },
    "ru": {
        "composeNewTweet": "Твитнуть",
        "contentWarningNudity": "Нагота",
        "contentWarningViolence": "Насилие",
        "contentWarningSensitiveContent": "Контент деликатного характера",
        "joinDate": "Регистрация: $date$",
        "moreTweets": "Больше твитов",
        "navBookmarks": "Закладки",
        "navCommunities": "Сообщества",
        "navMessages": "Сообщения",
        "navExplore": "Поиск",
        "navSearch": "Поиск",
        "navHome": "Главная",
        "navLists": "Списки",
        "navNotifications": "Уведомления",
        "navProfile": "Профиль",
        "navSettings": "Настройки",
        "statsFollowers": "читателей",
        "statsFollowing": "Читаемые",
        "statsLikes": "Нравится",
        "statsMoments": "Моменты",
        "statsTweets": "Твиты",
        "topics": "Темы",
        "translateTweet": "Перевести твит",
        "users": "Пользователей",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Дата рождения: $date$",
        "bornYear": "Год рождения: $year$",
        "favorite": "В избранное",
        "favorites": "Избранное",
        "followedBy0": "Нет в читаемых у пользователей, которых читаете вы",
        "followedBy1": "В читаемых у $p1$",
        "followedBy2": "В читаемых у $p1$ и $p2$",
        "followedBy3": "В читаемых у $p1$, $p2$ и $p3$",
        "followedBy4Plus": "В читаемых у $p1$, $p2$ и еще $nr$ пользователей, которых вы читаете",
        "translatedTweetInfo": "Язык оригинала: $lang$, переведено с помощью $source$",
        "updatedInfo": "Обновлено до $version$!",
        "updatedInfoChangelog": "Список изменений",
        "settingsHeaderTimeline": "Лента",
        "settingsHeaderSidebars": "Боковые панели",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Общее оформление",
        "settingsHeaderOther": "Другое",
        "forceLatest": "Всегда открывать в ленте вкладку «Вы читаете»",
        "forceLatestDesc": "Если включен этот параметр, то всегда, когда вы посещаете /home, в ленте будет выбираться вкладка «Вы читаете» вместо «Для вас».",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Большие превью изображений",
        "biggerPreviewsDesc": "Показывать превью высоких изображений в твитах во всю высоту.",
        "hideTranslateTweetButton": "Скрыть строку «Перевести твит»",
        "tweetIconsPullLeft": "Сгруппировать кнопки взаимодействия с твитами слева",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Всегда показывать сразу медиафайлы с предупреждениями о содержании",
        "hideTweetAnalytics": "Скрыть публичную аналитику твитов",
        "hideMoreTweets": "Скрыть секцию «Больше твитов» на страницах твитов",
        "hideMoreTweetsDesc": "Эти дополнительные твиты не имеют отношения к текущему твиту, а просто показывают популярные в данный момент твиты чтобы заполнить потенциально пустое место.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Фиксированные боковые панели",
        "smallSidebars": "Уменьшенные боковые панели",
        "smallSidebarsDesc": "Боковые панели шириной 290px вместо 350px.",
        "hideTrends": "Скрыть «Что нового?» (тренды)",
        "leftTrends": "«Что нового?» слева",
        "leftTrendsDesc": "Отображать «Что нового?» в левой колонке.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Старый дизайн профиля",
        "squareAvatars": "Квадратные аватары",
        "profileMediaRedirect": "Открывать сразу /media при посещении профилей пользователей",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Скрыть «Кого читать»",
        "hideFollowSuggestionsBox": "Скрыть $type$ в $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Использовать свой цвет",
        "colorOverrideDesc": "Установить свой цвет вместо цвета по умолчанию.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Иконки Rosetta",
        "rosettaIconsDesc": "Использовать иконки из шрифта Rosetta, который использовался до 2017 года.",
        "favoriteLikes": "Заменить Лайки на Избранное",
        "birdIcon": "Показывать лого твиттера с птицей вместо его замены",
        "birdIconDesc": "Это также заменяет иконку сайта во вкладке.",
        "updateNotifications": "Уведомления об обновлениях GoodTwitter 2",
        "expandTcoShortlinks": "Расшифровать короткие ссылки t.co"
    },
    "id": {
        "composeNewTweet": "Tweet",
        "contentWarningNudity": "Ketelanjangan",
        "contentWarningViolence": "Kekerasan",
        "contentWarningSensitiveContent": "Konten sensitif",
        "joinDate": "Bergabung pada $date$",
        "navBookmarks": "Markah",
        "navCommunities": "Komunitas",
        "navMessages": "Pesan",
        "navExplore": "Jelajahi",
        "navSearch": "Cari",
        "navHome": "Beranda",
        "navLists": "Daftar",
        "navNotifications": "Notifikasi",
        "navProfile": "Profil",
        "navSettings": "Pengaturan",
        "statsFollowers": "Pengikut",
        "statsFollowing": "Mengikuti",
        "statsLikes": "Suka",
        "statsMoments": "Momen",
        "statsTweets": "Tweet",
        "topics": "Topik",
        "translateTweet": "Terjemahkan Tweet",
        "users": "Pengguna",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Lahir $date$",
        "bornYear": "Lahir $year$",
        "favorite": "Favorit",
        "favorites": "Favorit",
        "followedBy0": "Tidak diikuti oleh siapa pun yang Anda ikuti",
        "followedBy1": "Diikuti oleh $p1$",
        "followedBy2": "Diikuti oleh $p1$ dan $p2$",
        "followedBy3": "Diikuti oleh $p1$, $p2$ dan $p3$",
        "followedBy4Plus": "Diikuti oleh $p1$, $p2$ dan $nr$ lainnya yang Anda ikuti",
        "translatedTweetInfo": "Diterjemahkan ke $lang$ dari $source$",
        "updatedInfo": "Diperbaharui ke $version$!",
        "updatedInfoChangelog": "Log perubahan",
        "settingsHeaderTimeline": "Linimasa",
        "settingsHeaderSidebars": "Bilah samping",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Tampilan Global",
        "settingsHeaderOther": "Lainnya",
        "forceLatest": "Paksa mode \"Tweet Terbaru Lebih Dahulu\"",
        "forceLatestDesc": "Mengaktifkan mode tweet terbaru sudah tidak permanen lagi. Dengan mengaktifkan pengaturan ini, situs secara otomatis beralih kembali ke mode \"Tweet Terbaru\".",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Pratinjau gambar yang lebih besar",
        "biggerPreviewsDesc": "Gambar tinggi dalam tweet ditampilkan dalam ukuran penuh.",
        "hideTranslateTweetButton": "Sembunykan tombol “Terjemahkan Tweet”",
        "tweetIconsPullLeft": "Kelompokkan tombol interaksi tweet di sebelah kiri",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Selalu tampilkan media dengan peringatan konten",
        "hideTweetAnalytics": "Sembunyikan analitik publik untuk tweet",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Lengketkan bilah samping",
        "smallSidebars": "Bilah samping kecil",
        "smallSidebarsDesc": "290px alih-alih sidebar lebar 350px.",
        "hideTrends": "Sembunyikan tren",
        "leftTrends": "Bilah sisi tren kiri",
        "leftTrendsDesc": "Tampilkan tren di bilah sisi kiri.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Tampilan profil lawas",
        "squareAvatars": "Avatar kotak",
        "profileMediaRedirect": "Alihkan ke /media ketika mengunjungi halaman profil.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Sembunyikan saran ikuti (Topik, Pengguna & Daftar)",
        "hideFollowSuggestionsBox": "Sembunyikan $type$ dari $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Gunakan warna kustom",
        "colorOverrideDesc": "Tetapkan warna khusus untuk mengganti warna default.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Ikon Rosetta",
        "rosettaIconsDesc": "Gunakan font ikon Rosetta pra-2017",
        "favoriteLikes": "Mengganti suka dengan favorit (hanya ikonnya saja untuk saat ini)",
        "birdIcon": "Gunakan ikon Twitter normal alih-alih meme dari tahun 2010",
        "updateNotifications": "Notifikasi pembaruan GoodTwitter 2",
        "expandTcoShortlinks": "Perluas tautan pendek t.co"
    },
    "ca": {
        "composeNewTweet": "Tuiteja",
        "contentWarningNudity": "Nuesa",
        "contentWarningViolence": "Violència",
        "contentWarningSensitiveContent": "Contingut sensible",
        "joinDate": "Data en què s'hi va unir: $date$",
        "moreTweets": "Més tuits",
        "navBookmarks": "Preferits",
        "navCommunities": "Comunitats",
        "navMessages": "Missatges",
        "navExplore": "Explora",
        "navSearch": "Cerca",
        "navHome": "Inici",
        "navLists": "Llistes",
        "navNotifications": "Notificacions",
        "navProfile": "Perfil",
        "navSettings": "Settings",
        "statsFollowers": "Seguidors",
        "statsFollowing": "Seguint",
        "statsLikes": "Agradaments",
        "statsMoments": "Moments",
        "statsTweets": "Tuits",
        "topics": "Temes",
        "translateTweet": "Tradueix el tuit",
        "users": "Usuaris",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Data de naixement: $date$",
        "bornYear": "Any de naixement: $year$",
        "favorite": "Favorit",
        "favorites": "Favorits",
        "followedBy0": "No el segueix ningú que segueixis",
        "followedBy1": "Seguit per l'usuari $p1$",
        "followedBy2": "Seguit pels usuaris $p1$ i $p2$",
        "followedBy3": "Seguit pels usuaris $p1$, $p2$ i $p3$",
        "followedBy4Plus": "Seguit pels usuaris $p1$, $p2$ i per $nr$ usuaris més que segueixes",
        "translatedTweetInfo": "Traduït del $lang$ per $source$",
        "updatedInfo": "Actualitzat a la versió $version$!",
        "updatedInfoChangelog": "Registre de cambis",
        "settingsHeaderTimeline": "Cronologia",
        "settingsHeaderSidebars": "Barres laterals",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Aparença general",
        "settingsHeaderOther": "Altres",
        "forceLatest": "Força “Seguint” com a cronologia per omissió",
        "forceLatestDesc": "Amb aquesta preferència activa, la pestanya “Seguint” estarà seleccionada sempre que visitis /home.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Previsualitzacions d'imatge més grans",
        "biggerPreviewsDesc": "Les imatges altes dels tuits es mostren amb la seva altura completa.",
        "hideTranslateTweetButton": "Amaga el botó “Tradueix el Tuit”",
        "tweetIconsPullLeft": "Mou els botons per interactuar amb tuits a l'esquerra",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Mostra sempre el contingut mutlimèdia amb advertències",
        "hideTweetAnalytics": "Amaga les estadístiques públiques dels tuits",
        "hideMoreTweets": "Amaga la secció “Més tuits” a les pàgines del tuits",
        "hideMoreTweetsDesc": "Aquests tuits adicionals no tenen res a veure amb el tuit actual i solament mostren tuits en tendència per omplir espai buit.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Barres laterals enganxoses",
        "smallSidebars": "Barres laterals petites",
        "smallSidebarsDesc": "Barres laterals de 290px en comptes de barres laterals amples de 350px.",
        "hideTrends": "Amaga les tendències",
        "leftTrends": "Tendències de la barra lateral esquerra",
        "leftTrendsDesc": "Mostra les tendències a la barra lateral esquerra.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Antic disseny de perfil",
        "squareAvatars": "Avatars quadrats",
        "profileMediaRedirect": "Redirecciona a /media quan visitis pàgines de perfil",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Amaga les sugerències de seguiment (Temes, usuaris i llistes)",
        "hideFollowSuggestionsBox": "Amaga $type$ de $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Utilitza un color personalitzat",
        "colorOverrideDesc": "Estableix un color personalitzat que substitueixi el preestablert.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Icones de Rosetta",
        "rosettaIconsDesc": "Utilitza Rosetta, la font d'icones d'abans de 2017",
        "favoriteLikes": "Substitueix agradaments amb favorits (només icones de moment)",
        "birdIcon": "Mostra l'icona normal de Twiter en comptes de mems del 2010",
        "birdIconDesc": "També canvia el “favicon”.",
        "updateNotifications": "Notificacions d'actualitzacions de GoodTwitter 2",
        "expandTcoShortlinks": "Expandeix els enllaços curts t.co"
    },
    "zh": {
        "composeNewTweet": "推文",
        "contentWarningViolence": "Violence",
        "joinDate": "$date$ 加入",
        "moreTweets": "更多推文",
        "navBookmarks": "书签",
        "navMessages": "私信",
        "navExplore": "探索",
        "navSearch": "搜索",
        "navHome": "主页",
        "navLists": "列表",
        "navNotifications": "通知",
        "navProfile": "个人资料",
        "navSettings": "设置",
        "statsFollowers": "关注者",
        "statsFollowing": "正在关注",
        "statsLikes": "喜欢",
        "statsMoments": "瞬间",
        "statsTweets": "推文",
        "topics": "话题",
        "translateTweet": "翻译推文",
        "users": "用户",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "出生于 $date$",
        "bornYear": "出生于 $year$",
        "favorites": "Favorites",
        "followedBy0": "你关注的人中没有人关注",
        "followedBy1": "$p1$ 关注了此账号",
        "followedBy2": "$p1$ 和 $p2$ 关注了此账号",
        "followedBy3": "$p1$、$p2$ 和 $p3$ 都已关注",
        "followedBy4Plus": "$p1$、$p2$ 和你关注的另外 $nr$ 人关注了此账号",
        "translatedTweetInfo": "由 $source$ 翻译自 $lang$ ",
        "updatedInfo": "升级到 $version$!",
        "updatedInfoChangelog": "更新日志",
        "settingsHeaderTimeline": "时间线",
        "settingsHeaderSidebars": "侧边栏",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderOther": "其它",
        "forceLatest": "强制使用最近推文模式",
        "forceLatestDesc": "推特已经无法永久启用最近推文模式；当启用此选项时，GoodTwitter 2 会帮你自动切换回最近推文模式。",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "预览更大尺寸的图片",
        "biggerPreviewsDesc": "推文中的长图会以其原始长度来显示",
        "hideTranslateTweetButton": "隐藏翻译推文按钮",
        "tweetIconsPullLeft": "Bunch up tweet interaction buttons to the left",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarningsDesc": "Images and videos hidden because of \"Sensitive content\" etc. are shown without having to press \"Show\". The kinds to show can be chosen after turning this on.",
        "hideMoreTweets": "Hide “More Tweets” section on tweet page",
        "highlightLinkCards": "Highlight external link images",
        "stickySidebars": "固定侧边栏",
        "smallSidebars": "更窄的侧边栏",
        "smallSidebarsDesc": "侧边栏的宽度将从350px变为290px。",
        "hideTrends": "隐藏趋势",
        "leftTrends": "侧边栏趋势",
        "leftTrendsDesc": "在左侧的侧边栏显示趋势。",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "以传统方式显示个人资料",
        "squareAvatars": "正方形头像",
        "profileMediaRedirect": "Redirect to /media when visiting profile pages.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "隐藏推荐关注",
        "hideFollowSuggestionsBox": "Hide $type$ from $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverrideDesc": "Changes the color of links, buttons, etc. Turn this on and choose a color.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIconsDesc": "Use the pre 2017 Rosetta icon font",
        "favoriteLikesDesc": "The heart below tweets becomes a star, which turns yellow when pressed. Only the icon changes, the word “like” stays.",
        "birdIconDesc": "The icon of x.com in the browser tab (favicon) becomes the bird, too.",
        "updateNotifications": "GoodTwitter 2 更新通知",
        "expandTcoShortlinks": "Expand t.co shortlinks"
    },
    "de": {
        "composeNewTweet": "Twittern",
        "contentWarningNudity": "Nudity",
        "contentWarningViolence": "Violence",
        "contentWarningSensitiveContent": "Sensitive content",
        "joinDate": "Seit $date$ bei Twitter",
        "moreTweets": "Mehr Tweets",
        "navBookmarks": "Lesezeichen",
        "navCommunities": "Communities",
        "navMessages": "Nachrichten",
        "navExplore": "Entdecken",
        "navSearch": "Suchen",
        "navHome": "Startseite",
        "navLists": "Listen",
        "navNotifications": "Mitteilungen",
        "navProfile": "Profil",
        "navSettings": "Einstellungen",
        "statsFollowers": "Follower",
        "statsFollowing": "Folge ich",
        "statsLikes": "Gefällt mir",
        "statsMoments": "Moments",
        "statsTweets": "Tweets",
        "topics": "Themen",
        "translateTweet": "Tweet übersetzen",
        "users": "Nutzer",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Geboren am $date$",
        "bornYear": "Geboren $year$",
        "favorite": "Favorit",
        "favorites": "Favoriten",
        "followedBy0": "Gefolgt von niemandem, dem du folgst",
        "followedBy1": "Gefolgt von $p1$",
        "followedBy2": "Gefolgt von $p1$ und $p2$",
        "followedBy3": "Gefolgt von $p1$, $p2$ und $p3$",
        "followedBy4Plus": "Gefolgt von $p1$, $p2$ und $nr$ weiteren Personen, denen du folgst",
        "translatedTweetInfo": "Original ($lang$) übersetzt von $source$",
        "updatedInfo": "Aktualisiert auf $version$!",
        "updatedInfoChangelog": "Changelog",
        "settingsHeaderTimeline": "Timeline",
        "settingsHeaderSidebars": "Seitenleisten",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Allgemeines Aussehen",
        "settingsHeaderOther": "Diverses",
        "forceLatest": "„Folge ich“ als Standard-Timeline",
        "forceLatestDesc": "Wählt „Folge ich“ standardmäßig aus, wenn man die Startseite aufruft.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Größere Bildervorschauen",
        "biggerPreviewsDesc": "Bildervorschauen in Tweets werden komplett angezeigt.",
        "hideTranslateTweetButton": "„Tweet übersetzen“ verstecken",
        "tweetIconsPullLeft": "Linksbündige Tweet-Interaktions-Knöpfe",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Medien mit Inhaltswarnung immer anzeigen",
        "hideTweetAnalytics": "Statistiken/Analytics für Tweets verstecken",
        "hideMoreTweets": "„Mehr Tweets“-Abschnitt auf Tweetseiten verstecken",
        "hideMoreTweetsDesc": "Diese zusätzlichen Tweets haben inhaltlich nichts mit dem aktuell betrachteten Tweet zu tun und sind nur dafür da, den evtl. leeren Raum unterhalb des Tweets zu füllen.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Feste Seitenleisten",
        "smallSidebars": "Schmalere Seitenleisten",
        "smallSidebarsDesc": "290px anstelle von 350px breiten Seitenleisten.",
        "hideTrends": "Trends verstecken",
        "leftTrends": "Trends in der linken Seitenleiste",
        "leftTrendsDesc": "Verschiebt die Trends in die linke Seitenleiste.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Altes Profil-Layout",
        "squareAvatars": "Eckige Avatare",
        "profileMediaRedirect": "Umleiten auf /media beim Besuch von Profilen",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Folgen-Vorschläge verstecken (Themen, Nutzer & Listen)",
        "hideFollowSuggestionsBox": "Verstecke $type$ in $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Akzentfarbe",
        "colorOverrideDesc": "Eigene Farbe, die als Akzentton verwendet wird.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Rosetta Icons",
        "rosettaIconsDesc": "Ersetzt manche Icons mit denen der Rosetta-Schriftart von vor 2017",
        "favoriteLikes": "Ersetzt „Gefällt mir“-Angaben durch Favoriten",
        "birdIcon": "Ersetze X-Icon durch den Twitter-Vogel",
        "updateNotifications": "GoodTwitter-2-Update-Benachrichtigungen",
        "expandTcoShortlinks": "t.co-Links auflösen"
    },
    "bg": {
        "composeNewTweet": "Туитване",
        "contentWarningNudity": "Голота",
        "contentWarningViolence": "Насилие",
        "contentWarningSensitiveContent": "Деликатно съдържание",
        "joinDate": "Присъединяване $date$",
        "navBookmarks": "Отметки",
        "navCommunities": "Общности",
        "navMessages": "Съобщения",
        "navExplore": "Изследване",
        "navSearch": "Търсене",
        "navHome": "Начало",
        "navLists": "Списъци",
        "navNotifications": "Известия",
        "navProfile": "Профил",
        "navSettings": "Settings",
        "statsFollowers": "Последователи",
        "statsFollowing": "Следвано",
        "statsLikes": "Харесвания",
        "statsMoments": "Моменти",
        "statsTweets": "Туитове",
        "topics": "Теми",
        "translateTweet": "Превод на туит",
        "users": "Потребители",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Дата на раждане $date$",
        "bornYear": "Година на раждане $year$",
        "favorite": "Любим",
        "favorites": "Любими",
        "followedBy0": "Не е следван от никой от вашите последователи",
        "followedBy1": "Последван от $p1$",
        "followedBy2": "Последван от $p1$ и $p2$",
        "followedBy3": "Последван от $p1$, $p2$ и $p3$",
        "followedBy4Plus": "Последван от $p1$, $p2$ и $nr$ от твоите последователи",
        "translatedTweetInfo": "Преведено от $lang$ на $source$",
        "qbBlock": "Блокиране",
        "qbBlocked": "Блокиран",
        "qbUnblock": "Разблокирай",
        "updatedInfo": "Обновено до версия $version$!",
        "updatedInfoChangelog": "Списък с промени",
        "settingsHeaderTimeline": "Хронология",
        "settingsHeaderSidebars": "Странични панели",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Глобален облик",
        "settingsHeaderOther": "Други",
        "forceLatest": "Задължителна подредба \"Най-новите Туитове първи\"",
        "forceLatestDesc": "Режимът \"Най-новите Туитове първи\" вече не е постоянен. Активирайки тази настройка ще направите сайта винаги да работи в този режим.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "По-големи прегледи на картинките.",
        "biggerPreviewsDesc": "Високите картинки се показват в пълен размер.",
        "hideTranslateTweetButton": "Скрий бутона “Превод на Туит”",
        "tweetIconsPullLeft": "Групирай бутоните за взаимодействие на туит вляво",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Винаги показва медията с предупреждения за съдържанието",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Статични панели",
        "smallSidebars": "Малки панели",
        "smallSidebarsDesc": "Панели с широчина 290px вместо 350px.",
        "hideTrends": "Скрий тенденциите",
        "leftTrends": "Актуални теми вляво",
        "leftTrendsDesc": "Покажи актуалните теми в левият панел.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Legacy profile layout",
        "squareAvatars": "Квадратни снимки на профила",
        "enableQuickBlock": "Включване на Quickblock (бързо блокиране)",
        "enableQuickBlockDesc": "Задръжте мишката над бутона за следване за 3 секунди, за да блокирате даден профил.",
        "profileMediaRedirect": "Винаги позване първо на медията при посещение на профил",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Скриване на предложения за следване (Теми, Потребители и Списъци)",
        "hideFollowSuggestionsBox": "Скриване на $type$ от $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Използване на собствен цвят",
        "colorOverrideDesc": "Избор на собствен цвят вместо този по подразбиране.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Икони Rosetta",
        "rosettaIconsDesc": "Използване на Rosetta шрифт с икони от преди 2017 година.",
        "favoriteLikes": "Замяна на \"харесвания\" с \"добавяне в любими\" (засега само икони)",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "GoodTwitter 2 известия за обновяване",
        "expandTcoShortlinks": "Разкриване на връзките t.co до пълен адрес"
    },
    "ro": {
        "composeNewTweet": "Dă Tweet",
        "contentWarningNudity": "Nuditate",
        "contentWarningViolence": "Violență",
        "contentWarningSensitiveContent": "Conținut sensibil",
        "joinDate": "S-a alăturat în $date$",
        "moreTweets": "Mai multe Tweeturi",
        "navBookmarks": "Marcaje",
        "navCommunities": "Comunități",
        "navMessages": "Mesaje",
        "navExplore": "Explorează",
        "navSearch": "Caută",
        "navHome": "Pagina principală",
        "navLists": "Liste",
        "navNotifications": "Notificări",
        "navProfile": "Profil",
        "navSettings": "Setări",
        "statsFollowers": "Urmăritori",
        "statsFollowing": "Urmăriți",
        "statsLikes": "Aprecieri",
        "statsMoments": "Momente",
        "statsTweets": "Tweeturi",
        "topics": "Subiectele",
        "translateTweet": "Tradu Tweetul",
        "users": "Utilizatori",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "S-a născut în data de $date$",
        "bornYear": "S-a născut în anul $year$",
        "favorite": "Favorit",
        "favorites": "Favorite",
        "followedBy0": "Nu este urmărit de nicio persoană pe care o urmărești",
        "followedBy1": "Urmărit de $p1$",
        "followedBy2": "Urmărit de $p1$ și $p2$",
        "followedBy3": "Urmărit de $p1$, $p2$ și $p3$",
        "followedBy4Plus": "Urmărit de $p1$, $p2$ și de încă $nr$ persoane pe care le urmărești",
        "translatedTweetInfo": "Traducere din $lang$ de $source$",
        "updatedInfo": "Actualizat la $version$!",
        "updatedInfoChangelog": "Jurnal de schimbări",
        "settingsHeaderTimeline": "Cronologie",
        "settingsHeaderSidebars": "Barele laterale",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Aspect Global",
        "settingsHeaderOther": "Alte",
        "forceLatest": "Forțează „Cele mai recente Tweeturi”",
        "forceLatestDesc": "Activarea modului „Cele mai recente Tweeturi” nu mai este permanent. Cu acest setare activat, site-ul se schimbă automat înapoi la modul „Cele mai recente Tweeturi”.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Previzualizări de imagini mai mari",
        "biggerPreviewsDesc": "Imagini mai lungi în tweeturi sunt afișate la înălțimea maximă.",
        "hideTranslateTweetButton": "Ascunde butonul de tradus Tweetul",
        "tweetIconsPullLeft": "Mută butoanele de interacțiuni la stânga.",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Afișează mereu conținut media cu avertizări de conținut",
        "hideTweetAnalytics": "Ascunde vizualizările publice pentru tweeturi",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Bare laterale lipicioase",
        "smallSidebars": "Bare laterale mai mici",
        "smallSidebarsDesc": "Bare laterale cu lățimea de 290 pixeli înloc de 350 pixeli.",
        "hideTrends": "Ascunde Tendințele",
        "leftTrends": "Bara laterală de Tendințe în stânga",
        "leftTrendsDesc": "Arată tendințele în bara laterală de stânga.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Design de Profil Clasic",
        "squareAvatars": "Avatare Pătrate",
        "profileMediaRedirect": "Redirecționează către /media atunci când vizitați paginile de profil",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Ascunde sugestii de urmărit (Subiecte și Utilizatori)",
        "hideFollowSuggestionsBox": "Ascunde $type$ din $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Folosește o culoare personalizată",
        "colorOverrideDesc": "Setează o culoare personalizată pentru a înlocui culoarea implicită.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Pictograme Rosetta",
        "rosettaIconsDesc": "Folosește pictogramele Rosetta din pre-2017.",
        "favoriteLikes": "Înlocuiți Aprecierile cu Favorite",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "Notificări de Actualizare GoodTwitter 2",
        "expandTcoShortlinks": "Extinde link-uri scurte t.co"
    },
    "fr": {
        "composeNewTweet": "Tweeter",
        "contentWarningNudity": "Nudité",
        "contentWarningViolence": "Violence",
        "contentWarningSensitiveContent": "Contenu sensible",
        "joinDate": "A rejoint Twitter en $date$",
        "moreTweets": "Plus de Tweets",
        "navBookmarks": "Signets",
        "navCommunities": "Communautés",
        "navMessages": "Messages",
        "navExplore": "Explorer",
        "navSearch": "Rechercher",
        "navHome": "Accueil",
        "navLists": "Listes",
        "navNotifications": "Notifications",
        "navProfile": "Profil",
        "navSettings": "Paramètres",
        "statsFollowers": "abonnés",
        "statsFollowing": "abonnements",
        "statsLikes": "J'aime",
        "statsMoments": "Moments",
        "statsTweets": "Tweets",
        "topics": "Sujets",
        "translateTweet": "Traduire le Tweet",
        "users": "Utilisateurs",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Naissance le $date$",
        "bornYear": "Naissance en $year$",
        "favorite": "Favori",
        "favorites": "Favoris",
        "followedBy0": "Suivi par aucune des personnes que vous suivez",
        "followedBy1": "Suivi par $p1$",
        "followedBy2": "Suivi par $p1$ et $p2$",
        "followedBy3": "Suivi par $p1$, $p2$ et $p3$",
        "followedBy4Plus": "Suivi par $p1$, $p2$ et $nr$ autres personnes que vous suivez",
        "translatedTweetInfo": "À l'origine en $lang$ et traduit par $source$",
        "updatedInfo": "Mis à jour à la version $version$ !",
        "updatedInfoChangelog": "Journal des modifications",
        "settingsHeaderTimeline": "Fil d'actualités",
        "settingsHeaderSidebars": "Barres latérales",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Apparence Générale",
        "settingsHeaderOther": "Autres",
        "forceLatest": "Forcer les tout derniers Tweets",
        "forceLatestDesc": "Activer le mode « tout derniers Tweets » n'est plus permanent. En activant cette option, le site revient automatiquement à ce mode.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Plus grand aperçu des images",
        "biggerPreviewsDesc": "Les grandes images dans les tweets sont affichées entièrement.",
        "hideTranslateTweetButton": "Cacher le bouton Traduire le Tweet",
        "tweetIconsPullLeft": "Resserrer tous les boutons d'interaction à un tweet sur la gauche",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Toujours afficher les médias marqués comme sensibles",
        "hideTweetAnalytics": "Cacher le nombre de vues sur les tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Barres latérales fixes",
        "smallSidebars": "Petites barres latérales",
        "smallSidebarsDesc": "Barres latérales de 290px au lieu de 350px de large.",
        "hideTrends": "Cacher les Tendances",
        "leftTrends": "Barre des Tendances à gauche",
        "leftTrendsDesc": "Affiche les Tendances dans la barre de gauche.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Affichage du profil de l'ancien Twitter",
        "squareAvatars": "Avatars Carrés",
        "profileMediaRedirect": "Rediriger vers /media lorsque vous visitez un profil.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Cacher Suggestions et Vous pourriez aimer",
        "hideFollowSuggestionsBox": "Cacher $type$ de $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Utiliser une couleur personnalisée",
        "colorOverrideDesc": "Permet de choisir une couleur personnalisée pour remplacer celle par défaut.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Icônes Rosetta",
        "rosettaIconsDesc": "Utiliser les icônes Rosetta (icônes pré-2017)",
        "favoriteLikes": "Remplacer les \"j'aime\" par les anciens \"favoris\" (effectue uniquement un changement d'icône pour le moment)",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "Notification de mise à jour de GoodTwitter 2",
        "expandTcoShortlinks": "Étendre les liens raccourcis t.co"
    },
    "pl": {
        "composeNewTweet": "Tweet",
        "contentWarningViolence": "Violence",
        "joinDate": "Dołączył/a $date$",
        "moreTweets": "Więcej Tweetów",
        "navBookmarks": "Zakładki",
        "navMessages": "Wiadomości",
        "navExplore": "Przeglądaj",
        "navSearch": "Szukaj",
        "navHome": "Główna",
        "navLists": "Listy",
        "navNotifications": "Powiadomienia",
        "navProfile": "Profil",
        "navSettings": "Ustawienia",
        "statsFollowers": "Obserwujący",
        "statsFollowing": "Obserwowani",
        "statsLikes": "Polubienia",
        "statsMoments": "Moments",
        "statsTweets": "Chwile",
        "topics": "Tematy",
        "translateTweet": "Przetłumacz Tweeta",
        "users": "Użytkowników",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Data urodzenia: $date$",
        "bornYear": "Data urodzenia: $year$",
        "favorites": "Favorites",
        "followedBy0": "Nie jest obserwowany przez żadnego z użytkowników, których obserwujesz",
        "followedBy1": "Obserwowany przez $p1$",
        "followedBy2": "Obserwowany przez $p1$ and $p2$",
        "followedBy3": "Obserwowany przez $p1$, $p2$ i $p3$",
        "followedBy4Plus": "Obserwowany przez $p1$, $p2$ i $nr$ innych użytkowników, których obserwujesz",
        "translatedTweetInfo": "Przetłumaczono z $lang$ przez $source$",
        "updatedInfo": "Zaktualizowano do $version$!",
        "updatedInfoChangelog": "Lista zmian",
        "settingsHeaderTimeline": "Oś czasu",
        "settingsHeaderSidebars": "Paski boczne",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderOther": "Inne",
        "forceLatest": "Wymuś najnowsze",
        "forceLatestDesc": "Wymuszanie trybu najnowszych wpisów nie jest już trwałe. Gdy włączysz tę opcję, strona będzie automatycznie przywracała opcję wyświetlania najnowszych tweetów.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Większy podgląd obrazków",
        "biggerPreviewsDesc": "Wysokie obrazki będą zawsze wyświetlane w ich pełnej wysokości.",
        "hideTranslateTweetButton": "Ukryj przycisk tłumaczenia tweetów",
        "tweetIconsPullLeft": "Bunch up tweet interaction buttons to the left",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarningsDesc": "Images and videos hidden because of \"Sensitive content\" etc. are shown without having to press \"Show\". The kinds to show can be chosen after turning this on.",
        "hideMoreTweets": "Hide “More Tweets” section on tweet page",
        "highlightLinkCards": "Highlight external link images",
        "stickySidebars": "Przylepne paski boczne",
        "smallSidebars": "Węższe paski boczne",
        "smallSidebarsDesc": "Paski boczne o szerokości 290px zamiast 350px.",
        "hideTrends": "Ukryj trendy",
        "leftTrends": "Trendy na pasku po lewej",
        "leftTrendsDesc": "Pokazuj trendy na pasku po lewej.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Stary układ profilu",
        "squareAvatars": "Kwadratowe awatary",
        "profileMediaRedirect": "Redirect to /media when visiting profile pages.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Ukryj Może Ci się spodobać",
        "hideFollowSuggestionsBox": "Hide $type$ from $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverrideDesc": "Changes the color of links, buttons, etc. Turn this on and choose a color.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIconsDesc": "Use the pre 2017 Rosetta icon font",
        "favoriteLikesDesc": "The heart below tweets becomes a star, which turns yellow when pressed. Only the icon changes, the word “like” stays.",
        "birdIconDesc": "The icon of x.com in the browser tab (favicon) becomes the bird, too.",
        "updateNotifications": "Powiadomienia o aktualizacjach GoodTwitter 2",
        "expandTcoShortlinks": "Rozwijaj skrócone linki t.co"
    },
    "nl": {
        "composeNewTweet": "Tweeten",
        "contentWarningNudity": "Naaktheid",
        "contentWarningViolence": "Geweld",
        "contentWarningSensitiveContent": "Gevoelige inhoud",
        "joinDate": "Lid geworden in $date$",
        "moreTweets": "Meer Tweets",
        "navBookmarks": "Bladwijzers",
        "navMessages": "Berichten",
        "navExplore": "Verkennen",
        "navSearch": "Zoeken",
        "navHome": "Startpagina",
        "navLists": "Lijsten",
        "navNotifications": "Meldingen",
        "navProfile": "Profiel",
        "navSettings": "Instellingen",
        "statsFollowers": "Volgers",
        "statsFollowing": "Volgend",
        "statsLikes": "Vind-ik-leuks",
        "statsMoments": "Momenten",
        "statsTweets": "Tweets",
        "topics": "Onderwerpen",
        "translateTweet": "Tweet vertalen",
        "users": "Gebruikers",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Geboren op $date$",
        "bornYear": "Geboren in $year$",
        "favorite": "Favoriet",
        "favorites": "Favorieten",
        "followedBy0": "Niet gevolgd door iemand die je volgt",
        "followedBy1": "Gevolgd door $p1$",
        "followedBy2": "Gevolgd door $p1$ en $p2$",
        "followedBy3": "Gevolgd door $p1$, $p2$ en $p3$",
        "followedBy4Plus": "Gevolgd door $p1$, $p2$ en $nr$ anderen die je volgt",
        "translatedTweetInfo": "Vertaald van $lang$ door $source$",
        "updatedInfo": "Ge-update naar $version$!",
        "updatedInfoChangelog": "Changelog",
        "settingsHeaderTimeline": "Tijdlijn",
        "settingsHeaderSidebars": "Zijbalken",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Globaal uiterlijk",
        "settingsHeaderOther": "Diversen",
        "forceLatest": "Forceer Nieuwste",
        "forceLatestDesc": "Inschakelen van de Nieuwste tweets modus is niet meer permanent. Met deze optie actief, schakelt de website automatisch terug naar de nieuwste tweets modus.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Grotere Voorbeelden",
        "biggerPreviewsDesc": "Afbeeldingen in tweets worden volledig afgebeeld.",
        "hideTranslateTweetButton": "Verberg de Vertaal Tweet knop",
        "tweetIconsPullLeft": "Bundel tweet-interactieknoppen aan de linkerkant",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Geef altijd media weer met inhoudswaarschuwingen",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Sticky Zijbalken",
        "smallSidebars": "Smalle Zijbalken",
        "smallSidebarsDesc": "290px in plaats van 350px wijde zijbalken.",
        "hideTrends": "Verberg Trends",
        "leftTrends": "Linker Zijbalk Trends",
        "leftTrendsDesc": "Toon de trends in de linker zijbalk.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Verouderde profiellay-out",
        "squareAvatars": "Vierkante Avatars",
        "profileMediaRedirect": "Redirect to /media when visiting profile pages.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Verberg Wie te volgen",
        "hideFollowSuggestionsBox": "Verberg $type$ van $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Aangepaste kleur gebruiken",
        "colorOverrideDesc": "Stel een aangepaste kleur in om de standaardkleur te overschrijven.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Rosetta-pictogrammen",
        "rosettaIconsDesc": "Gebruik het Rosetta-pictogramlettertype van vóór 2017",
        "favoriteLikes": "Vervang vind-ik-leuks door favorieten (voor nu alleen pictogrammen)",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "GoodTwitter 2 Update Notificaties",
        "expandTcoShortlinks": "Vouw t.co shortlinks uit"
    },
    "pt": {
        "composeNewTweet": "Tweetar",
        "contentWarningViolence": "Violence",
        "joinDate": "Ingressou em $date$",
        "moreTweets": "Mais Tweets",
        "navBookmarks": "Itens salvos",
        "navMessages": "Mensagens",
        "navExplore": "Explorar",
        "navSearch": "Buscar",
        "navHome": "Página inicial",
        "navLists": "Listas",
        "navNotifications": "Notificações",
        "navProfile": "Perfil",
        "navSettings": "Configurações",
        "statsFollowers": "Seguidores",
        "statsFollowing": "Seguindo",
        "statsLikes": "Curtidas",
        "statsMoments": "Moments",
        "statsTweets": "Tweets",
        "topics": "Tópicos",
        "translateTweet": "Traduzir Tweet",
        "users": "Usuários",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Nascido(a) em $date$",
        "bornYear": "Nascido(a) em $year$",
        "favorites": "Favorites",
        "followedBy0": "Não é seguido por ninguém que você segue",
        "followedBy1": "Seguido por $p1$",
        "followedBy2": "Seguido por $p1$ e $p2$",
        "followedBy3": "Seguido por $p1$, $p2$ e $p3$",
        "followedBy4Plus": "Seguido por $p1$, $p2$ e outros $nr$ que você segue",
        "translatedTweetInfo": "Traduzido do $lang$ por $source$",
        "updatedInfo": "Atualizado para á $version$!",
        "updatedInfoChangelog": "Changelog",
        "settingsHeaderTimeline": "Timeline",
        "settingsHeaderSidebars": "Barras laterais",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Aparência Global",
        "settingsHeaderOther": "Outros",
        "forceLatest": "Forçar Tweets Mais Recentes",
        "forceLatestDesc": "Habilitando o modo de Tweets mais recentes não é mais permanente. Com esta opção ativada, o site automaticamente ativa a opção de Tweets mais recentes.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Pré-visualização de Imagens Grandes",
        "biggerPreviewsDesc": "Imagens altas em Tweets são exibidas em sua altura original.",
        "hideTranslateTweetButton": "Esconder Botão de Traduzir Tweet",
        "tweetIconsPullLeft": "Agrupar botões de interação do Tweet à esquerda.",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarningsDesc": "Images and videos hidden because of \"Sensitive content\" etc. are shown without having to press \"Show\". The kinds to show can be chosen after turning this on.",
        "hideMoreTweets": "Hide “More Tweets” section on tweet page",
        "highlightLinkCards": "Highlight external link images",
        "stickySidebars": "Barras laterais fixas",
        "smallSidebars": "Pequenas Barras laterais",
        "smallSidebarsDesc": "Barras laterais com 290 pixels de largura ao invés de 350px.",
        "hideTrends": "Esconder Trends",
        "leftTrends": "Barra lateral esquerda de Trends",
        "leftTrendsDesc": "Mostre os trends na barra lateral esquerda.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Layout de Perfil Legado",
        "squareAvatars": "Avatares Quadrados",
        "profileMediaRedirect": "Redirect to /media when visiting profile pages.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Esconder Quem Seguir",
        "hideFollowSuggestionsBox": "Hide $type$ from $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Usar Cor Personalizada",
        "colorOverrideDesc": "Definir uma cor personalizada para substituir a padrão.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIconsDesc": "Use the pre 2017 Rosetta icon font",
        "favoriteLikesDesc": "The heart below tweets becomes a star, which turns yellow when pressed. Only the icon changes, the word “like” stays.",
        "birdIconDesc": "The icon of x.com in the browser tab (favicon) becomes the bird, too.",
        "updateNotifications": "Notificações de atualização do GoodTwitter 2",
        "expandTcoShortlinks": "Expandir Links Curtos t.co"
    },
    "tr": {
        "composeNewTweet": "Tweetle",
        "contentWarningNudity": "Çıplaklık",
        "contentWarningViolence": "Vahşet",
        "contentWarningSensitiveContent": "Hassas içerik",
        "joinDate": "$date$ tarihinde katıldı",
        "moreTweets": "Daha fazla Tweet",
        "navBookmarks": "Yer İşaretleri",
        "navCommunities": "Communities",
        "navMessages": "Mesajlar",
        "navExplore": "Keşfet",
        "navSearch": "Ara",
        "navHome": "Anasayfa",
        "navLists": "Listeler",
        "navNotifications": "Bildirimler",
        "navProfile": "Profil",
        "navSettings": "Ayarlar",
        "statsFollowers": "Takipçi",
        "statsFollowing": "Takip edilen",
        "statsLikes": "Beğeni",
        "statsMoments": "Anlar",
        "statsTweets": "Tweetler",
        "topics": "Konular",
        "translateTweet": "Tweeti çevir",
        "users": "Kullanıcılar",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "$date$ tarihinde doğdu",
        "bornYear": "$year$ yılında doğdu",
        "favorite": "Favori",
        "favorites": "Favoriler",
        "followedBy0": "Takip ettiğiniz kimse tarafından takip edilmiyor",
        "followedBy1": "$p1$ tarafından takip ediliyor",
        "followedBy2": "$p1$ ve $p2$ tarafından takip ediliyor",
        "followedBy3": "$p1$, $p2$ ve $p3$ tarafından takip ediliyor",
        "followedBy4Plus": "$p1$, $p2$ ve $nr$ takip ettiğiniz diğer kişiler tarafından takip ediliyor",
        "translatedTweetInfo": "$lang$ dilinden $source$ göre çevrildi",
        "updatedInfo": "$version$ sürümüne güncellendi!",
        "updatedInfoChangelog": "Değişiklikler",
        "settingsHeaderTimeline": "Zaman Dilimi",
        "settingsHeaderSidebars": "Kenar Çubuğu",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Genel Görünüm",
        "settingsHeaderOther": "Diğer",
        "forceLatest": "“Son tweetleri başta göster” moduna zorla",
        "forceLatestDesc": "Son atılan tweetleri başta görme modunu etkinleştirmek artık kalıcı değil. Bu ayar aktifken site otomatik olarak “Son Tweetler” moduna geri döner.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Daha büyük resim ön izlemeleri",
        "biggerPreviewsDesc": "Tweetlerdeki uzun fotoğraflar tam boyutuyla görünür.",
        "hideTranslateTweetButton": "“Çeviriyi göster” butonunu gizle",
        "tweetIconsPullLeft": "Tweet etkileşim düğmelerini sol tarafta bir araya getir",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "İçerik uyarısına sahip medyayı her zaman göster",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Yapışkan kenar çubukları",
        "smallSidebars": "Küçük kenar çubukları",
        "smallSidebarsDesc": "350px yerine 290px kenar çubukları.",
        "hideTrends": "Trendleri gizle",
        "leftTrends": "Trendler sol kenar çubuğunda",
        "leftTrendsDesc": "Trendleri sol kenar çubuğunda göster.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Eski profil düzeni",
        "squareAvatars": "Kare avatarlar",
        "profileMediaRedirect": "Redirect to /media when visiting profile pages.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Takip önerilerini gizle (Gündemler, Kullanıcılar ve Listeler)",
        "hideFollowSuggestionsBox": "Hide $type$ from $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Kişisel renk kullan",
        "colorOverrideDesc": "Varsayılan renkler yerine kişisel renkleri kullan.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Rosetta simgeleri",
        "rosettaIconsDesc": "2017 öncesi Rosetta simgesi yazı tipini kullan",
        "favoriteLikes": "Kalbi yıldız ile değiştir (şimdilik sadece simge olarak)",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "GoodTwitter 2 güncelleme bildirimleri",
        "expandTcoShortlinks": "t.co kısa linklerini uzun olarak göster"
    },
    "vi": {
        "composeNewTweet": "Tweet",
        "contentWarningNudity": "Ảnh khoả thân",
        "contentWarningViolence": "Bạo lực",
        "contentWarningSensitiveContent": "Nội dung nhạy cảm",
        "joinDate": "Đã tham gia $date$",
        "moreTweets": "Thêm Tweet",
        "navBookmarks": "Dấu trang",
        "navCommunities": "Cộng đồng",
        "navMessages": "Tin nhắn",
        "navExplore": "Khám phá",
        "navSearch": "Tìm kiếm",
        "navHome": "Trang chủ",
        "navLists": "Danh sách",
        "navNotifications": "Thông báo",
        "navProfile": "Hồ sơ",
        "navSettings": "Cài đặt",
        "statsFollowers": "Được theo dõi",
        "statsFollowing": "Đang theo dõi",
        "statsLikes": "Lượt thích",
        "statsMoments": "Khoảnh khắc",
        "statsTweets": "Tweets",
        "topics": "Chủ đề",
        "translateTweet": "Dịch Tweet",
        "users": "Người dùng",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Sinh vào ngày $date$",
        "bornYear": "Sinh vào năm $year$",
        "favorite": "Yêu thích",
        "favorites": "Yêu thích",
        "followedBy0": "Không được theo dõi bởi bất kỳ ai mà bạn đang theo dõi",
        "followedBy1": "Được theo dõi bởi $p1$",
        "followedBy2": "Được theo dõi bởi $p1$ và $p2$",
        "followedBy3": "Được theo dõi bởi $p1$, $p2$ và $p3$",
        "followedBy4Plus": "Được theo dõi bởi $p1$, $p2$ và $nr$ người khác mà bạn theo dõi",
        "translatedTweetInfo": "Được dịch từ $lang$ bởi $source$",
        "updatedInfo": "Cập nhật đến $version$!",
        "updatedInfoChangelog": "Thay đổi",
        "settingsHeaderTimeline": "Dòng thời gian",
        "settingsHeaderSidebars": "Thanh bên",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Giao diện chung",
        "settingsHeaderOther": "Khác",
        "forceLatest": "Sử dụng “Đang theo dõi” như là timeline mặc định",
        "forceLatestDesc": "Với thiết đặt này, Twitter sẽ tự động chuyển sang trang “Đang theo dõi” mỗi lần bạn truy cập vào /home",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Ảnh xem trước lớn hơn",
        "biggerPreviewsDesc": "Những bức ảnh cao trong các tweet sẽ được hiện ở độ phân giải tối đa.",
        "hideTranslateTweetButton": "Ẩn nút “Dịch Tweet”",
        "tweetIconsPullLeft": "Dịch các nút tương tác với tweet về phía bên trái",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Luôn hiển thị ảnh và video với cảnh báo nội dung",
        "hideTweetAnalytics": "Ẩn các số liệu công khai",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Ghim thanh bên",
        "smallSidebars": "Thanh bên nhỏ hơn",
        "smallSidebarsDesc": "Thanh bên hiển thị 290px thay vì 350px.",
        "hideTrends": "Ẩn xu hướng",
        "leftTrends": "Xu hướng ở bên trái",
        "leftTrendsDesc": "Hiển thị mục xu hướng ở thanh bên trái.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Bố cục trang hồ sơ cũ",
        "squareAvatars": "Hình đại diện vuông",
        "profileMediaRedirect": "Chuyển hướng đến /media khi truy cập trang hồ sơ.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Ẩn các gợi ý từ theo dõi (Chủ đề, Người dùng & Danh sách)",
        "hideFollowSuggestionsBox": "Ẩn $type$ từ $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Dùng màu tuỳ chỉnh",
        "colorOverrideDesc": "Thay thế màu chủ đạo mặc định.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Biểu tượng Rosetta",
        "rosettaIconsDesc": "Sử dụng biểu tượng Rosetta từ năm 2017 về trước",
        "favoriteLikes": "Thay thế thích với yêu thích (chỉ biểu tượng)",
        "birdIcon": "Hiện thị biểu tượng chim xanh thay vì biểu tượng doge ở logo",
        "updateNotifications": "Thông báo cập nhật GoodTwitter 2",
        "expandTcoShortlinks": "Mở rộng liên kết t.co"
    },
    "en": {
        "composeNewTweet": "Tweet",
        "contentWarningNudity": "Nudity",
        "contentWarningViolence": "Violence",
        "contentWarningSensitiveContent": "Sensitive content",
        "joinDate": "Joined $date$",
        "moreTweets": "More Tweets",
        "navBookmarks": "Bookmarks",
        "navCommunities": "Communities",
        "navMessages": "Messages",
        "navExplore": "Explore",
        "navSearch": "Search",
        "navHome": "Home",
        "navLists": "Lists",
        "navNotifications": "Notifications",
        "navProfile": "Profile",
        "navLogout": "Log out",
        "navSettings": "Settings",
        "statsFollowers": "Followers",
        "statsFollowing": "Following",
        "statsLikes": "Likes",
        "statsMoments": "Moments",
        "statsTweets": "Tweets",
        "topics": "Topics",
        "translateTweet": "Translate Tweet",
        "users": "Users",
        "uiIndicatorNew": "new UI",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "linkCardDestination": "↗ $domain$",
        "uiIndicatorOld": "old UI",
        "bornDate": "Born $date$",
        "bornYear": "Born $year$",
        "favorite": "Favorite",
        "favorites": "Favorites",
        "followedBy0": "Not followed by anyone you’re following",
        "followedBy1": "Followed by $p1$",
        "followedBy2": "Followed by $p1$ and $p2$",
        "followedBy3": "Followed by $p1$, $p2$ and $p3$",
        "followedBy4Plus": "Followed by $p1$, $p2$ and $nr$ others you follow",
        "translatedTweetInfo": "Translated from $lang$",
        "showOriginal": "Show original",
        "updatedInfo": "Updated to $version$!",
        "updatedInfoChangelog": "Changelog",
        "settingsHeaderTimeline": "Timeline",
        "settingsHeaderSidebars": "Sidebars",
        "panelCenter": "Center panel",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelCenterProfile": "Center panel (profile pages)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Global Look",
        "settingsHeaderOther": "Other",
        "forceLatest": "Force “Following” as default timeline",
        "forceLatestDesc": "With this setting active, the “Following” tab will be selected everytime you visit /home.",
        "forceAllNotifications": "Always show the “All” tab when opening the notifications",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Show tall images bigger",
        "biggerPreviewsDesc": "Tall images are normally limited in height. With this setting, the whole image is shown in full width. (Only tweets with a single image)",
        "hideTranslateTweetButton": "Hide the buttons for manual translation",
        "hideTranslateTweetButtonDesc": "This setting is for people who don't use automatic translation of tweets in other languages. If you use automatic translation, you can ignore it.\n\n[About this setting]\nX translates tweets in other languages automatically, but automatic translation can be turned off (manual translation) per language.\n\n* How to switch automatic translation: use the gear next to “Show original” on a translated tweet\n\nTweets in languages with automatic translation turned off show a “Translate Tweet” button to translate them manually.\n\nCheck this box to hide those buttons.\n(“Show original” on automatically translated tweets stays)",
        "tweetIconsPullLeft": "Bunch up tweet interaction buttons to the left",
        "hideTweetGrokIcon": "Hide the Grok icon of tweets",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Always show media with content warnings",
        "showMediaWithContentWarningsDesc": "Images and videos hidden because of \"Sensitive content\" etc. are shown without having to press \"Show\". The kinds to show can be chosen after turning this on.",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweets": "Hide “More Tweets” section on tweet page",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCards": "Highlight external link images",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead, so they are easy to tell apart from photos.",
        "stickySidebars": "Keep both sidebars visible while scrolling",
        "stickySidebarsDesc": "When turned off, both sidebars scroll together with the timeline.",
        "smallSidebars": "Compact sidebars (350px → 290px wide)",
        "smallSidebarsDesc": "Both sidebars also stay visible in somewhat narrower windows.",
        "hideTrends": "Hide trends",
        "leftTrends": "Left sidebar trends",
        "leftTrendsDesc": "Show the trends in the left sidebar.",
        "leftSidebarOnly": "Move everything from the right sidebar to the left",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Old Twitter layout for profile pages",
        "legacyProfileDesc": "Shows the header image over the full width of the page, with the numbers of tweets, following and followers right below it. Name and bio move to the left side.",
        "squareAvatars": "Square avatars",
        "squareAvatarsDesc": "Shows avatars as squares with slightly rounded corners, not only on profile pages but also in timelines and on tweet pages.",
        "profileMediaRedirect": "Show the “Media” tab first when opening a profile",
        "profileMediaRedirectDesc": "Profile pages normally open with the “Posts” tab. With this setting, they open with the “Media” tab (images and videos). While it is open, the tab is named after what it shows (e.g. images or videos). Press it again to switch between them.",
        "widerMain": "Make the center panel wider",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Hide follow suggestions (Topics, Users & Lists)",
        "hideFollowSuggestionsDesc": "After turning this on, you can choose where (center panel, right panel) and what to hide.",
        "hideFollowSuggestionsBox": "Hide $type$ from $location$",
        "hideRelevantPeople": "Hide relevant people",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "font": "Display font",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontClassic": "Same fonts as GoodTwitter2 so far",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontOriginal": "Don't change the fonts set by x.com",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStroke": "Make the text bolder",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Use custom color",
        "colorOverrideDesc": "Changes the color of links, buttons, etc. Turn this on and choose a color.",
        "hideAds": "Hide ads",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtons": "Hide the Grok and chat buttons",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Old tweet icons (Rosetta)",
        "rosettaIconsDesc": "The icons for reply, retweet, like etc. look like they did on Twitter before 2017.",
        "favoriteLikes": "Show the like heart as the old “favorite” star",
        "favoriteLikesDesc": "The heart below tweets becomes a star, which turns yellow when pressed. Only the icon changes, the word “like” stays.",
        "birdIcon": "Replace X icon with bird",
        "birdIconDesc": "The icon of x.com in the browser tab (favicon) becomes the bird, too.",
        "updateNotifications": "Show an “Updated” notice after GoodTwitter 2 was updated",
        "updateNotificationsDesc": "When GoodTwitter 2 has been updated to a new version, a notice with a link to the changelog appears in the sidebar. Pressing “×” hides it until the next update.",
        "expandTcoShortlinks": "Replace t.co links with the URLs they lead to",
        "expandTcoShortlinksDesc": "Links in tweets etc. are short URLs (t.co) that don't tell where they lead. With this setting, hovering over a link shows the actual URL. Clicking also opens it directly, without t.co."
    },
    "sv": {
        "composeNewTweet": "Tweeta",
        "contentWarningViolence": "Violence",
        "joinDate": "Gick med $date$",
        "moreTweets": "Fler Tweets",
        "navBookmarks": "Bokmärken",
        "navMessages": "Meddelanden",
        "navExplore": "Utforska",
        "navSearch": "Sök",
        "navHome": "Hem",
        "navLists": "Listor",
        "navNotifications": "Notiser",
        "navProfile": "Profil",
        "navSettings": "Inställningar",
        "statsFollowers": "Följare",
        "statsFollowing": "Följer",
        "statsLikes": "Gillamarkeringar",
        "statsMoments": "Ögonblick",
        "statsTweets": "Tweets",
        "topics": "Ämnen",
        "translateTweet": "Översätt tweeten",
        "users": "Användare",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Född $date$",
        "bornYear": "Född $year$",
        "favorites": "Favorites",
        "followedBy1": "Followed by $p1$",
        "followedBy3": "Followed by $p1$, $p2$ and $p3$",
        "translatedTweetInfo": "Översatt från $lang$ av $source$",
        "updatedInfo": "Updated to $version$!",
        "settingsHeaderSidebars": "Sidebars",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderOther": "Other",
        "forceLatest": "Tvinga senaste",
        "forceLatestDesc": "Att aktivera läget för senaste tweets är inte längre permanent. Med den här inställningen aktiv kommer sidan automatiskt byta tillbaka till läget Senaste Tweets.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Större Bildförhandsvisningar",
        "biggerPreviewsDesc": "Långa bilder i tweets visas i sin fulla längd.",
        "hideTranslateTweetButtonDesc": "This setting is for people who don't use automatic translation of tweets in other languages. If you use automatic translation, you can ignore it.\n\n[About this setting]\nX translates tweets in other languages automatically, but automatic translation can be turned off (manual translation) per language.\n\n* How to switch automatic translation: use the gear next to “Show original” on a translated tweet\n\nTweets in languages with automatic translation turned off show a “Translate Tweet” button to translate them manually.\n\nCheck this box to hide those buttons.\n(“Show original” on automatically translated tweets stays)",
        "hideTweetGrokIcon": "Hide the Grok icon of tweets",
        "showMediaWithContentWarnings": "Always show media with content warnings",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Orörliga Sidofält",
        "smallSidebars": "Små Sidofält",
        "smallSidebarsDesc": "290px istället för 350px breda sidofält.",
        "leftTrends": "Trender i Vänster Sidofält",
        "leftTrendsDesc": "Visar trender i vänster sidofält.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfileDesc": "Shows the header image over the full width of the page, with the numbers of tweets, following and followers right below it. Name and bio move to the left side.",
        "squareAvatars": "Fyrkantiga Visningsbilder",
        "profileMediaRedirect": "Redirect to /media when visiting profile pages.",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestionsDesc": "After turning this on, you can choose where (center panel, right panel) and what to hide.",
        "hideRelevantPeople": "Hide relevant people",
        "font": "Display font",
        "fontClassic": "Same fonts as GoodTwitter2 so far",
        "fontOriginal": "Don't change the fonts set by x.com",
        "fontStroke": "Make the text bolder",
        "colorOverride": "Use custom color",
        "hideAds": "Hide ads",
        "hideGrokChatButtons": "Hide the Grok and chat buttons",
        "rosettaIcons": "Rosetta icons",
        "favoriteLikes": "Replace likes with favorites (only icons for now)",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotificationsDesc": "When GoodTwitter 2 has been updated to a new version, a notice with a link to the changelog appears in the sidebar. Pressing “×” hides it until the next update.",
        "expandTcoShortlinksDesc": "Links in tweets etc. normally go through the short URL (t.co) before the page opens. With this setting, the page opens directly, without t.co."
    },
    "uk": {
        "composeNewTweet": "Твітнути",
        "contentWarningNudity": "Нагота",
        "contentWarningViolence": "Насилля",
        "contentWarningSensitiveContent": "Контент делікатного характера",
        "joinDate": "Регистрация: $date$",
        "navBookmarks": "Закладки",
        "navCommunities": "Спільноти",
        "navMessages": "Повідомлення",
        "navExplore": "Пошук",
        "navSearch": "Пошук",
        "navHome": "Головна",
        "navLists": "Списки",
        "navNotifications": "Сповіщення",
        "navProfile": "Профіль",
        "navSettings": "Settings",
        "statsFollowers": "читачів",
        "statsFollowing": "читає(те)",
        "statsLikes": "Подобається",
        "statsMoments": "Моменти",
        "statsTweets": "Твіти",
        "topics": "Теми",
        "translateTweet": "Перекласти твіт",
        "users": "Користувачів",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Дата народження: $date$",
        "bornYear": "Год народження: $year$",
        "favorite": "В избранное",
        "favorites": "Избранное",
        "followedBy0": "Немає в читаемых у користувачів, яких ви читаєте",
        "followedBy1": "В читаємых у $p1$",
        "followedBy2": "В читаємых у $p1$ і $p2$",
        "followedBy3": "В читаємых у $p1$, $p2$ і $p3$",
        "followedBy4Plus": "В читаємых у $p1$, $p2$ і такоє $nr$ користувачів, яких вы читаєте",
        "translatedTweetInfo": "Мова оригінала: $lang$, перекладенно за допомогую $source$",
        "qbBlock": "Внести в червоний список",
        "qbBlocked": "В червоном спискі",
        "qbUnblock": "Прибрати з черного списка",
        "updatedInfo": "Оновлено до $version$!",
        "updatedInfoChangelog": "Список змін",
        "settingsHeaderTimeline": "Стрічка",
        "settingsHeaderSidebars": "Бокові панелі",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Загальне оформлення",
        "settingsHeaderOther": "Друге",
        "forceLatest": "Завжди останні твіти",
        "forceLatestDesc": "Вибір режима показу останніх твітов теперь є тимчасовим. Но якщо увімкнути цей параметр, сайт буде автоматично переключатися на режим показу останніх твітов.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Велике превью зображення",
        "biggerPreviewsDesc": "Показувати превью високих зображеннь в твітах на всю висоту",
        "hideTranslateTweetButton": "Сховати кнопку «Перекласти твіт»",
        "tweetIconsPullLeft": "Згрупувати кнопки взаємодії с твітами сліва",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Завжди показувати медіафайли с попередженням о змісту",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Фіксовані бокові панелі",
        "smallSidebars": "Зменшенні бокові панелі",
        "smallSidebarsDesc": "Бокові панелі шириной 290px замість 350px",
        "hideTrends": "Сховати «Актуальні теми»",
        "leftTrends": "Актуальні теми зліва",
        "leftTrendsDesc": "Відображати актуальні теми в лівой боковій панелі",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Старий дизайн профіля",
        "squareAvatars": "Квадтратні аватари",
        "enableQuickBlock": "Увімкнути швидке блокування",
        "enableQuickBlockDesc": "Наведіть і тримайте протягом 3 секунд курсор миші на кнопкі «Читати», для блокування профіля",
        "profileMediaRedirect": "Відкривати відразу /media при відвідуванні профілей користувача",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Сховати «Кого читать»",
        "hideFollowSuggestionsBox": "Сховати $type$ в $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Використовувати свой колір",
        "colorOverrideDesc": "Установити свій колір замість цвета по замовчуванням",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Іконки Rosetta",
        "rosettaIconsDesc": "Використовувати іконки з шрифту Rosetta, Який використовувався до 2017 року",
        "favoriteLikes": "Замінити Лайки на Вибране",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "Сповіщення о обновленнях GoodTwitter 2",
        "expandTcoShortlinks": "Розшифрувати короткі посилання t.co"
    },
    "sr": {
        "composeNewTweet": "Твитуј",
        "contentWarningNudity": "Нагост",
        "contentWarningViolence": "Насиље",
        "contentWarningSensitiveContent": "Осетљив садржај",
        "joinDate": "Датум придруживања $date$",
        "navBookmarks": "Обележивачи",
        "navCommunities": "Заједнице",
        "navMessages": "Поруке",
        "navExplore": "Истражите",
        "navSearch": "Претрага",
        "navHome": "Почетна",
        "navLists": "Листе",
        "navNotifications": "Обавештења",
        "navProfile": "Профил",
        "navSettings": "Settings",
        "statsFollowers": "пратиоца",
        "statsFollowing": "пратиш",
        "statsLikes": "Свиђања",
        "statsMoments": "Моменти",
        "statsTweets": "Твитови",
        "topics": "Теме",
        "translateTweet": "Преведи твит",
        "users": "Корисници",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "Датум рођен/на $date$",
        "bornYear": "Година рођен/на $year$",
        "favorite": "Омиљен",
        "favorites": "Омиљени",
        "followedBy0": "Не прати нико кога пратите",
        "followedBy1": "Праћен од $p1$",
        "followedBy2": "Праћен од $p1$ и $p2$",
        "followedBy3": "Праћен од $p1$, $p2$ и $p3$",
        "followedBy4Plus": "Праћен од $p1$, $p2$ и $nr$ друге које пратите",
        "translatedTweetInfo": "Изворни језик $lang$, преведено са $source$",
        "qbBlock": "Блокирај корисника",
        "qbBlocked": "Блокиран",
        "qbUnblock": "Одблокирај",
        "updatedInfo": "Ажурирано на $version$!",
        "updatedInfoChangelog": "Дневник промена",
        "settingsHeaderTimeline": "Трака",
        "settingsHeaderSidebars": "Бочна трака",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "Глобални изглед",
        "settingsHeaderOther": "Остало",
        "forceLatest": "Присилите режим „Прво најновији твитови“.",
        "forceLatestDesc": "Омогућавање најновијег режима твитова више није трајно. Када је ово подешавање активно, сајт се аутоматски враћа у режим „Најновији твитови“.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "Већи прегледи слика",
        "biggerPreviewsDesc": "Високе слике у твитовима су приказане у пуној висини.",
        "hideTranslateTweetButton": "Сакриј дугме „Преведи твит“.",
        "tweetIconsPullLeft": "Скупите дугмад за интеракцију са твитовима са леве стране",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "Увек прикажите медије са упозорењима о садржају",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "Фиксне бочне плоче",
        "smallSidebars": "Смањене бочне плоче",
        "smallSidebarsDesc": "Бочне траке ширине 290 пиксела уместо 350 пиксела",
        "hideTrends": "Сакриј „Шта је ново?“",
        "leftTrends": "Трендови на левој бочној траци",
        "leftTrendsDesc": "Прикажите трендове на левој бочној траци.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "Стари изглед профила",
        "squareAvatars": "Квадратни аватари",
        "enableQuickBlock": "Омогућите брзо блокирање",
        "enableQuickBlockDesc": "Задржите показивач миша преко дугмета за праћење 3 секунде да бисте блокирали профил.",
        "profileMediaRedirect": "Преусмерите на /media када посећујете странице профила",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "Сакриј предлоге за праћење (теме, корисници и листе)",
        "hideFollowSuggestionsBox": "Сакриј $type$ са $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "Користите прилагођену боју",
        "colorOverrideDesc": "Подесите прилагођену боју која ће заменити подразумевану.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "Икони Rosetta",
        "rosettaIconsDesc": "Користите иконе из фонта Rosetta коришћеног пре 2017",
        "favoriteLikes": "Замените лајкове са омиљеним (за сада само иконе)",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "Обавештења о ажурирању ГоодТвиттер 2",
        "expandTcoShortlinks": "Дешифрујте кратке везе t.co"
    },
    "ko": {
        "composeNewTweet": "트윗",
        "contentWarningNudity": "나체 노출",
        "contentWarningViolence": "폭력",
        "contentWarningSensitiveContent": "민감한 내용",
        "joinDate": "가입일: $date$",
        "moreTweets": "트윗 더 보기",
        "navBookmarks": "북마크",
        "navCommunities": "커뮤니티",
        "navMessages": "쪽지",
        "navExplore": "탐색하기",
        "navSearch": "검색",
        "navHome": "홈",
        "navLists": "리스트",
        "navNotifications": "알림",
        "navProfile": "프로필",
        "navSettings": "설정",
        "statsFollowers": "팔로워",
        "statsFollowing": "팔로잉",
        "statsLikes": "마음에 들어요",
        "statsMoments": "모멘트",
        "statsTweets": "트윗",
        "topics": "토픽",
        "translateTweet": "트윗 번역하기",
        "users": "사용자",
        "settingNotOnNewUi": "Not supported on the new UI yet",
        "uiIndicatorOld": "Old UI",
        "bornDate": "생일: $date$",
        "bornYear": "출생년도: $year$",
        "favorite": "관심글",
        "favorites": "관심글",
        "followedBy0": "내가 팔로우하는 사용자 중에는 팔로워가 없습니다",
        "followedBy1": "$p1$ 님이 팔로우합니다",
        "followedBy2": "$p1$, $p2$ 님이 팔로우합니다",
        "followedBy3": "$p1$, $p2$, $p3$ 님이 팔로우합니다",
        "followedBy4Plus": "$p1$ 님, $p2$ 님 외 $nr$ 명이 팔로우했습니다",
        "translatedTweetInfo": "$lang$에서 번역 ($source$ 제공)",
        "updatedInfo": "$version$ 버전으로 업데이트되었습니다!",
        "updatedInfoChangelog": "변경 기록",
        "settingsHeaderTimeline": "타임라인",
        "settingsHeaderSidebars": "사이드바",
        "panelCenterTimeline": "Center panel (timelines)",
        "panelRight": "Right panel",
        "settingsHeaderGlobalLook": "전체 외형",
        "settingsHeaderOther": "기타",
        "forceLatest": "항상 최신 트윗 보기",
        "forceLatestDesc": "최신 트윗 보기 모드는 더이상 저장되지 않습니다. 이 설정을 활성화하면 항상 자동으로 최신 트윗 보기 모드로 전환합니다.",
        "forceAllNotificationsDesc": "x.com opens the tab you viewed last. With this setting, “All” is opened even if you viewed “Mentions” before.",
        "biggerPreviews": "큰 이미지 미리보기",
        "biggerPreviewsDesc": "길이가 긴 이미지도 미리보기에서 크게 보이게 합니다.",
        "hideTranslateTweetButton": "트윗 번역 버튼 숨기기",
        "tweetIconsPullLeft": "트윗 아이콘을 왼쪽으로 옮기기",
        "hideTweetGrokIconDesc": "Hides the icon below or at the top right of tweets that asks Grok to explain the tweet.",
        "showMediaWithContentWarnings": "항상 콘텐츠 경고가 있는 미디어 표시",
        "hideTweetAnalytics": "Hide public analytics for tweets",
        "hideMoreTweetsDesc": "Below the replies, a tweet page may show a section titled “More Tweets” (“Discover more”) with recommended tweets that are not replies to the tweet. Turn this on to hide the whole section.",
        "highlightLinkCardsDesc": "Gives external link images (images that open an external site) square corners and a colored border, and shows where they lead below them, so they are easy to tell apart from photos.",
        "stickySidebars": "사이드바 고정",
        "smallSidebars": "작은 사이드바",
        "smallSidebarsDesc": "사이드바 크기를 350px에서 290px로 조정.",
        "hideTrends": "트렌드 숨기기",
        "leftTrends": "왼쪽 사이드바 트렌드",
        "leftTrendsDesc": "왼쪽 사이드바에 트렌드를 표시합니다.",
        "leftSidebarOnlyDesc": "The news, suggested users, footer, etc. are shown in the left sidebar below your profile, and there is no right sidebar anymore.",
        "legacyProfile": "예전 프로필 레이아웃",
        "squareAvatars": "사각형 프로필 사진",
        "profileMediaRedirect": "프로필 페이지 방문시 /media 주소로 이동",
        "widerMainDesc": "Enter the width of the center panel with the tweets in pixels (600 is the normal width, about 700 to 1000 is recommended). In narrow windows it only gets as wide as fits next to the sidebars.",
        "hideFollowSuggestions": "팔로우 추천 숨기기",
        "hideFollowSuggestionsBox": "숨기기 $type$ 위치 $location$",
        "hideRelevantPeopleDesc": "Hides the “Relevant people” shown when opening a news story or a tweet. After turning this on, you can choose where to hide them (center panel, right panel).",
        "fontDesc": "Choose the font for all of x.com. Except for “Don't change the fonts set by x.com”, the classic UI and the new UI show the same font.",
        "fontBrowser": "Sans-serif font of your web browser (sans-serif)",
        "fontCustom": "Any font (enter the name of a font that is installed on your OS)",
        "fontStrokeDesc": "Enter the width in pixels by which the outlines of the letters get thicker (about 0.1 to 1). This allows small steps with any font.",
        "colorOverride": "사용자 지정 색상 사용",
        "colorOverrideDesc": "기본 색상을 대체할 색상을 지정합니다.",
        "hideAdsDesc": "Hides the ads in timelines, replies and trends (“Ad”, “Promoted”), and the boxes at the top of the right sidebar in which x.com promotes its own services. The full screen offer of paid plans that may appear right after opening x.com is closed automatically. Not every ad can be recognized, so some may still appear.",
        "hideGrokChatButtonsDesc": "Hides the Grok and chat buttons in the bottom right corner.",
        "rosettaIcons": "로제타 아이콘",
        "rosettaIconsDesc": "2017년 이전 로제타 아이콘 폰트 사용하기",
        "favoriteLikes": "좋아요를 관심글로 바꾸기",
        "birdIcon": "Show normal twitter icon instead of memes from 2010",
        "updateNotifications": "GoodTwitter 2 업데이트 알림",
        "expandTcoShortlinks": "t.co 주소 확장하기"
    }
} })();

;(function (GM_getResourceText) {


(function () {
	'use strict';

	var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

	function getDefaultExportFromCjs (x) {
		return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
	}

	var es_regexp_exec = {};

	var globalThis_1;
	var hasRequiredGlobalThis;

	function requireGlobalThis () {
		if (hasRequiredGlobalThis) return globalThis_1;
		hasRequiredGlobalThis = 1;
		var check = function (it) {
		  return it && it.Math === Math && it;
		};

		// https://github.com/zloirock/core-js/issues/86#issuecomment-115759028
		globalThis_1 =
		  // eslint-disable-next-line es/no-global-this -- safe
		  check(typeof globalThis == 'object' && globalThis) ||
		  check(typeof window == 'object' && window) ||
		  // eslint-disable-next-line no-restricted-globals -- safe
		  check(typeof self == 'object' && self) ||
		  check(typeof commonjsGlobal == 'object' && commonjsGlobal) ||
		  check(typeof globalThis_1 == 'object' && globalThis_1) ||
		  // eslint-disable-next-line no-new-func -- fallback
		  (function () { return this; })() || Function('return this')();
		return globalThis_1;
	}

	var objectGetOwnPropertyDescriptor = {};

	var fails;
	var hasRequiredFails;

	function requireFails () {
		if (hasRequiredFails) return fails;
		hasRequiredFails = 1;
		fails = function (exec) {
		  try {
		    return !!exec();
		  } catch (error) {
		    return true;
		  }
		};
		return fails;
	}

	var descriptors;
	var hasRequiredDescriptors;

	function requireDescriptors () {
		if (hasRequiredDescriptors) return descriptors;
		hasRequiredDescriptors = 1;
		var fails = requireFails();

		// Detect IE8's incomplete defineProperty implementation
		descriptors = !fails(function () {
		  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
		  return Object.defineProperty({}, 1, { get: function () { return 7; } })[1] !== 7;
		});
		return descriptors;
	}

	var functionBindNative;
	var hasRequiredFunctionBindNative;

	function requireFunctionBindNative () {
		if (hasRequiredFunctionBindNative) return functionBindNative;
		hasRequiredFunctionBindNative = 1;
		var fails = requireFails();

		functionBindNative = !fails(function () {
		  // eslint-disable-next-line es/no-function-prototype-bind -- safe
		  var test = (function () { /* empty */ }).bind();
		  // eslint-disable-next-line no-prototype-builtins -- safe
		  return typeof test != 'function' || test.hasOwnProperty('prototype');
		});
		return functionBindNative;
	}

	var functionCall;
	var hasRequiredFunctionCall;

	function requireFunctionCall () {
		if (hasRequiredFunctionCall) return functionCall;
		hasRequiredFunctionCall = 1;
		var NATIVE_BIND = requireFunctionBindNative();

		var call = Function.prototype.call;
		// eslint-disable-next-line es/no-function-prototype-bind -- safe
		functionCall = NATIVE_BIND ? call.bind(call) : function () {
		  return call.apply(call, arguments);
		};
		return functionCall;
	}

	var objectPropertyIsEnumerable = {};

	var hasRequiredObjectPropertyIsEnumerable;

	function requireObjectPropertyIsEnumerable () {
		if (hasRequiredObjectPropertyIsEnumerable) return objectPropertyIsEnumerable;
		hasRequiredObjectPropertyIsEnumerable = 1;
		var $propertyIsEnumerable = {}.propertyIsEnumerable;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Nashorn ~ JDK8 bug
		var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({ 1: 2 }, 1);

		// `Object.prototype.propertyIsEnumerable` method implementation
		// https://tc39.es/ecma262/#sec-object.prototype.propertyisenumerable
		objectPropertyIsEnumerable.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
		  var descriptor = getOwnPropertyDescriptor(this, V);
		  return !!descriptor && descriptor.enumerable;
		} : $propertyIsEnumerable;
		return objectPropertyIsEnumerable;
	}

	var createPropertyDescriptor;
	var hasRequiredCreatePropertyDescriptor;

	function requireCreatePropertyDescriptor () {
		if (hasRequiredCreatePropertyDescriptor) return createPropertyDescriptor;
		hasRequiredCreatePropertyDescriptor = 1;
		createPropertyDescriptor = function (bitmap, value) {
		  return {
		    enumerable: !(bitmap & 1),
		    configurable: !(bitmap & 2),
		    writable: !(bitmap & 4),
		    value: value
		  };
		};
		return createPropertyDescriptor;
	}

	var functionUncurryThis;
	var hasRequiredFunctionUncurryThis;

	function requireFunctionUncurryThis () {
		if (hasRequiredFunctionUncurryThis) return functionUncurryThis;
		hasRequiredFunctionUncurryThis = 1;
		var NATIVE_BIND = requireFunctionBindNative();

		var FunctionPrototype = Function.prototype;
		var call = FunctionPrototype.call;
		// eslint-disable-next-line es/no-function-prototype-bind -- safe
		var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);

		functionUncurryThis = NATIVE_BIND ? uncurryThisWithBind : function (fn) {
		  return function () {
		    return call.apply(fn, arguments);
		  };
		};
		return functionUncurryThis;
	}

	var classofRaw;
	var hasRequiredClassofRaw;

	function requireClassofRaw () {
		if (hasRequiredClassofRaw) return classofRaw;
		hasRequiredClassofRaw = 1;
		var uncurryThis = requireFunctionUncurryThis();

		var toString = uncurryThis({}.toString);
		var stringSlice = uncurryThis(''.slice);

		classofRaw = function (it) {
		  return stringSlice(toString(it), 8, -1);
		};
		return classofRaw;
	}

	var indexedObject;
	var hasRequiredIndexedObject;

	function requireIndexedObject () {
		if (hasRequiredIndexedObject) return indexedObject;
		hasRequiredIndexedObject = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var classof = requireClassofRaw();

		var $Object = Object;
		var split = uncurryThis(''.split);

		// fallback for non-array-like ES3 and non-enumerable old V8 strings
		indexedObject = fails(function () {
		  // throws an error in rhino, see https://github.com/mozilla/rhino/issues/346
		  // eslint-disable-next-line no-prototype-builtins -- safe
		  return !$Object('z').propertyIsEnumerable(0);
		}) ? function (it) {
		  return classof(it) === 'String' ? split(it, '') : $Object(it);
		} : $Object;
		return indexedObject;
	}

	var isNullOrUndefined;
	var hasRequiredIsNullOrUndefined;

	function requireIsNullOrUndefined () {
		if (hasRequiredIsNullOrUndefined) return isNullOrUndefined;
		hasRequiredIsNullOrUndefined = 1;
		// we can't use just `it == null` since of `document.all` special case
		// https://tc39.es/ecma262/#sec-IsHTMLDDA-internal-slot-aec
		isNullOrUndefined = function (it) {
		  return it === null || it === undefined;
		};
		return isNullOrUndefined;
	}

	var requireObjectCoercible;
	var hasRequiredRequireObjectCoercible;

	function requireRequireObjectCoercible () {
		if (hasRequiredRequireObjectCoercible) return requireObjectCoercible;
		hasRequiredRequireObjectCoercible = 1;
		var isNullOrUndefined = requireIsNullOrUndefined();

		var $TypeError = TypeError;

		// `RequireObjectCoercible` abstract operation
		// https://tc39.es/ecma262/#sec-requireobjectcoercible
		requireObjectCoercible = function (it) {
		  if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
		  return it;
		};
		return requireObjectCoercible;
	}

	var toIndexedObject;
	var hasRequiredToIndexedObject;

	function requireToIndexedObject () {
		if (hasRequiredToIndexedObject) return toIndexedObject;
		hasRequiredToIndexedObject = 1;
		// toObject with fallback for non-array-like ES3 strings
		var IndexedObject = requireIndexedObject();
		var requireObjectCoercible = requireRequireObjectCoercible();

		toIndexedObject = function (it) {
		  return IndexedObject(requireObjectCoercible(it));
		};
		return toIndexedObject;
	}

	var isCallable;
	var hasRequiredIsCallable;

	function requireIsCallable () {
		if (hasRequiredIsCallable) return isCallable;
		hasRequiredIsCallable = 1;
		// https://tc39.es/ecma262/#sec-IsHTMLDDA-internal-slot
		var documentAll = typeof document == 'object' && document.all;

		// `IsCallable` abstract operation
		// https://tc39.es/ecma262/#sec-iscallable
		// eslint-disable-next-line unicorn/no-typeof-undefined -- required for testing
		isCallable = typeof documentAll == 'undefined' && documentAll !== undefined ? function (argument) {
		  return typeof argument == 'function' || argument === documentAll;
		} : function (argument) {
		  return typeof argument == 'function';
		};
		return isCallable;
	}

	var isObject;
	var hasRequiredIsObject;

	function requireIsObject () {
		if (hasRequiredIsObject) return isObject;
		hasRequiredIsObject = 1;
		var isCallable = requireIsCallable();

		isObject = function (it) {
		  return typeof it == 'object' ? it !== null : isCallable(it);
		};
		return isObject;
	}

	var getBuiltIn;
	var hasRequiredGetBuiltIn;

	function requireGetBuiltIn () {
		if (hasRequiredGetBuiltIn) return getBuiltIn;
		hasRequiredGetBuiltIn = 1;
		var globalThis = requireGlobalThis();
		var isCallable = requireIsCallable();

		var aFunction = function (argument) {
		  return isCallable(argument) ? argument : undefined;
		};

		getBuiltIn = function (namespace, method) {
		  return arguments.length < 2 ? aFunction(globalThis[namespace]) : globalThis[namespace] && globalThis[namespace][method];
		};
		return getBuiltIn;
	}

	var objectIsPrototypeOf;
	var hasRequiredObjectIsPrototypeOf;

	function requireObjectIsPrototypeOf () {
		if (hasRequiredObjectIsPrototypeOf) return objectIsPrototypeOf;
		hasRequiredObjectIsPrototypeOf = 1;
		var uncurryThis = requireFunctionUncurryThis();

		objectIsPrototypeOf = uncurryThis({}.isPrototypeOf);
		return objectIsPrototypeOf;
	}

	var environmentUserAgent;
	var hasRequiredEnvironmentUserAgent;

	function requireEnvironmentUserAgent () {
		if (hasRequiredEnvironmentUserAgent) return environmentUserAgent;
		hasRequiredEnvironmentUserAgent = 1;
		var globalThis = requireGlobalThis();

		var navigator = globalThis.navigator;
		var userAgent = navigator && navigator.userAgent;

		environmentUserAgent = userAgent ? String(userAgent) : '';
		return environmentUserAgent;
	}

	var environmentV8Version;
	var hasRequiredEnvironmentV8Version;

	function requireEnvironmentV8Version () {
		if (hasRequiredEnvironmentV8Version) return environmentV8Version;
		hasRequiredEnvironmentV8Version = 1;
		var globalThis = requireGlobalThis();
		var userAgent = requireEnvironmentUserAgent();

		var process = globalThis.process;
		var Deno = globalThis.Deno;
		var versions = process && process.versions || Deno && Deno.version;
		var v8 = versions && versions.v8;
		var match, version;

		if (v8) {
		  match = v8.split('.');
		  // in old Chrome, versions of V8 isn't V8 = Chrome / 10
		  // but their correct versions are not interesting for us
		  version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
		}

		// BrowserFS NodeJS `process` polyfill incorrectly set `.v8` to `0.0`
		// so check `userAgent` even if `.v8` exists, but 0
		if (!version && userAgent) {
		  match = userAgent.match(/Edge\/(\d+)/);
		  if (!match || match[1] >= 74) {
		    match = userAgent.match(/Chrome\/(\d+)/);
		    if (match) version = +match[1];
		  }
		}

		environmentV8Version = version;
		return environmentV8Version;
	}

	var symbolConstructorDetection;
	var hasRequiredSymbolConstructorDetection;

	function requireSymbolConstructorDetection () {
		if (hasRequiredSymbolConstructorDetection) return symbolConstructorDetection;
		hasRequiredSymbolConstructorDetection = 1;
		/* eslint-disable es/no-symbol -- required for testing */
		var V8_VERSION = requireEnvironmentV8Version();
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		var $String = globalThis.String;

		// eslint-disable-next-line es/no-object-getownpropertysymbols -- required for testing
		symbolConstructorDetection = !!Object.getOwnPropertySymbols && !fails(function () {
		  var symbol = Symbol('symbol detection');
		  // Chrome 38 Symbol has incorrect toString conversion
		  // `get-own-property-symbols` polyfill symbols converted to object are not Symbol instances
		  // nb: Do not call `String` directly to avoid this being optimized out to `symbol+''` which will,
		  // of course, fail.
		  return !$String(symbol) || !(Object(symbol) instanceof Symbol) ||
		    // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
		    !Symbol.sham && V8_VERSION && V8_VERSION < 41;
		});
		return symbolConstructorDetection;
	}

	var useSymbolAsUid;
	var hasRequiredUseSymbolAsUid;

	function requireUseSymbolAsUid () {
		if (hasRequiredUseSymbolAsUid) return useSymbolAsUid;
		hasRequiredUseSymbolAsUid = 1;
		/* eslint-disable es/no-symbol -- required for testing */
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();

		useSymbolAsUid = NATIVE_SYMBOL &&
		  !Symbol.sham &&
		  typeof Symbol.iterator == 'symbol';
		return useSymbolAsUid;
	}

	var isSymbol;
	var hasRequiredIsSymbol;

	function requireIsSymbol () {
		if (hasRequiredIsSymbol) return isSymbol;
		hasRequiredIsSymbol = 1;
		var getBuiltIn = requireGetBuiltIn();
		var isCallable = requireIsCallable();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();

		var $Object = Object;

		isSymbol = USE_SYMBOL_AS_UID ? function (it) {
		  return typeof it == 'symbol';
		} : function (it) {
		  var $Symbol = getBuiltIn('Symbol');
		  return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
		};
		return isSymbol;
	}

	var tryToString;
	var hasRequiredTryToString;

	function requireTryToString () {
		if (hasRequiredTryToString) return tryToString;
		hasRequiredTryToString = 1;
		var $String = String;

		tryToString = function (argument) {
		  try {
		    return $String(argument);
		  } catch (error) {
		    return 'Object';
		  }
		};
		return tryToString;
	}

	var aCallable;
	var hasRequiredACallable;

	function requireACallable () {
		if (hasRequiredACallable) return aCallable;
		hasRequiredACallable = 1;
		var isCallable = requireIsCallable();
		var tryToString = requireTryToString();

		var $TypeError = TypeError;

		// `Assert: IsCallable(argument) is true`
		aCallable = function (argument) {
		  if (isCallable(argument)) return argument;
		  throw new $TypeError(tryToString(argument) + ' is not a function');
		};
		return aCallable;
	}

	var getMethod;
	var hasRequiredGetMethod;

	function requireGetMethod () {
		if (hasRequiredGetMethod) return getMethod;
		hasRequiredGetMethod = 1;
		var aCallable = requireACallable();
		var isNullOrUndefined = requireIsNullOrUndefined();

		// `GetMethod` abstract operation
		// https://tc39.es/ecma262/#sec-getmethod
		getMethod = function (V, P) {
		  var func = V[P];
		  return isNullOrUndefined(func) ? undefined : aCallable(func);
		};
		return getMethod;
	}

	var ordinaryToPrimitive;
	var hasRequiredOrdinaryToPrimitive;

	function requireOrdinaryToPrimitive () {
		if (hasRequiredOrdinaryToPrimitive) return ordinaryToPrimitive;
		hasRequiredOrdinaryToPrimitive = 1;
		var call = requireFunctionCall();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();

		var $TypeError = TypeError;

		// `OrdinaryToPrimitive` abstract operation
		// https://tc39.es/ecma262/#sec-ordinarytoprimitive
		ordinaryToPrimitive = function (input, pref) {
		  var fn, val;
		  if (pref === 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
		  if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
		  if (pref !== 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
		  throw new $TypeError("Can't convert object to primitive value");
		};
		return ordinaryToPrimitive;
	}

	var sharedStore = {exports: {}};

	var isPure;
	var hasRequiredIsPure;

	function requireIsPure () {
		if (hasRequiredIsPure) return isPure;
		hasRequiredIsPure = 1;
		isPure = false;
		return isPure;
	}

	var defineGlobalProperty;
	var hasRequiredDefineGlobalProperty;

	function requireDefineGlobalProperty () {
		if (hasRequiredDefineGlobalProperty) return defineGlobalProperty;
		hasRequiredDefineGlobalProperty = 1;
		var globalThis = requireGlobalThis();

		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var defineProperty = Object.defineProperty;

		defineGlobalProperty = function (key, value) {
		  try {
		    defineProperty(globalThis, key, { value: value, configurable: true, writable: true });
		  } catch (error) {
		    globalThis[key] = value;
		  } return value;
		};
		return defineGlobalProperty;
	}

	var hasRequiredSharedStore;

	function requireSharedStore () {
		if (hasRequiredSharedStore) return sharedStore.exports;
		hasRequiredSharedStore = 1;
		var IS_PURE = requireIsPure();
		var globalThis = requireGlobalThis();
		var defineGlobalProperty = requireDefineGlobalProperty();

		var SHARED = '__core-js_shared__';
		var store = sharedStore.exports = globalThis[SHARED] || defineGlobalProperty(SHARED, {});

		(store.versions || (store.versions = [])).push({
		  version: '3.43.0',
		  mode: IS_PURE ? 'pure' : 'global',
		  copyright: '© 2014-2025 Denis Pushkarev (zloirock.ru)',
		  license: 'https://github.com/zloirock/core-js/blob/v3.43.0/LICENSE',
		  source: 'https://github.com/zloirock/core-js'
		});
		return sharedStore.exports;
	}

	var shared;
	var hasRequiredShared;

	function requireShared () {
		if (hasRequiredShared) return shared;
		hasRequiredShared = 1;
		var store = requireSharedStore();

		shared = function (key, value) {
		  return store[key] || (store[key] = value || {});
		};
		return shared;
	}

	var toObject;
	var hasRequiredToObject;

	function requireToObject () {
		if (hasRequiredToObject) return toObject;
		hasRequiredToObject = 1;
		var requireObjectCoercible = requireRequireObjectCoercible();

		var $Object = Object;

		// `ToObject` abstract operation
		// https://tc39.es/ecma262/#sec-toobject
		toObject = function (argument) {
		  return $Object(requireObjectCoercible(argument));
		};
		return toObject;
	}

	var hasOwnProperty_1;
	var hasRequiredHasOwnProperty;

	function requireHasOwnProperty () {
		if (hasRequiredHasOwnProperty) return hasOwnProperty_1;
		hasRequiredHasOwnProperty = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toObject = requireToObject();

		var hasOwnProperty = uncurryThis({}.hasOwnProperty);

		// `HasOwnProperty` abstract operation
		// https://tc39.es/ecma262/#sec-hasownproperty
		// eslint-disable-next-line es/no-object-hasown -- safe
		hasOwnProperty_1 = Object.hasOwn || function hasOwn(it, key) {
		  return hasOwnProperty(toObject(it), key);
		};
		return hasOwnProperty_1;
	}

	var uid;
	var hasRequiredUid;

	function requireUid () {
		if (hasRequiredUid) return uid;
		hasRequiredUid = 1;
		var uncurryThis = requireFunctionUncurryThis();

		var id = 0;
		var postfix = Math.random();
		var toString = uncurryThis(1.1.toString);

		uid = function (key) {
		  return 'Symbol(' + (key === undefined ? '' : key) + ')_' + toString(++id + postfix, 36);
		};
		return uid;
	}

	var wellKnownSymbol;
	var hasRequiredWellKnownSymbol;

	function requireWellKnownSymbol () {
		if (hasRequiredWellKnownSymbol) return wellKnownSymbol;
		hasRequiredWellKnownSymbol = 1;
		var globalThis = requireGlobalThis();
		var shared = requireShared();
		var hasOwn = requireHasOwnProperty();
		var uid = requireUid();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();

		var Symbol = globalThis.Symbol;
		var WellKnownSymbolsStore = shared('wks');
		var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol['for'] || Symbol : Symbol && Symbol.withoutSetter || uid;

		wellKnownSymbol = function (name) {
		  if (!hasOwn(WellKnownSymbolsStore, name)) {
		    WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol, name)
		      ? Symbol[name]
		      : createWellKnownSymbol('Symbol.' + name);
		  } return WellKnownSymbolsStore[name];
		};
		return wellKnownSymbol;
	}

	var toPrimitive;
	var hasRequiredToPrimitive;

	function requireToPrimitive () {
		if (hasRequiredToPrimitive) return toPrimitive;
		hasRequiredToPrimitive = 1;
		var call = requireFunctionCall();
		var isObject = requireIsObject();
		var isSymbol = requireIsSymbol();
		var getMethod = requireGetMethod();
		var ordinaryToPrimitive = requireOrdinaryToPrimitive();
		var wellKnownSymbol = requireWellKnownSymbol();

		var $TypeError = TypeError;
		var TO_PRIMITIVE = wellKnownSymbol('toPrimitive');

		// `ToPrimitive` abstract operation
		// https://tc39.es/ecma262/#sec-toprimitive
		toPrimitive = function (input, pref) {
		  if (!isObject(input) || isSymbol(input)) return input;
		  var exoticToPrim = getMethod(input, TO_PRIMITIVE);
		  var result;
		  if (exoticToPrim) {
		    if (pref === undefined) pref = 'default';
		    result = call(exoticToPrim, input, pref);
		    if (!isObject(result) || isSymbol(result)) return result;
		    throw new $TypeError("Can't convert object to primitive value");
		  }
		  if (pref === undefined) pref = 'number';
		  return ordinaryToPrimitive(input, pref);
		};
		return toPrimitive;
	}

	var toPropertyKey;
	var hasRequiredToPropertyKey;

	function requireToPropertyKey () {
		if (hasRequiredToPropertyKey) return toPropertyKey;
		hasRequiredToPropertyKey = 1;
		var toPrimitive = requireToPrimitive();
		var isSymbol = requireIsSymbol();

		// `ToPropertyKey` abstract operation
		// https://tc39.es/ecma262/#sec-topropertykey
		toPropertyKey = function (argument) {
		  var key = toPrimitive(argument, 'string');
		  return isSymbol(key) ? key : key + '';
		};
		return toPropertyKey;
	}

	var documentCreateElement;
	var hasRequiredDocumentCreateElement;

	function requireDocumentCreateElement () {
		if (hasRequiredDocumentCreateElement) return documentCreateElement;
		hasRequiredDocumentCreateElement = 1;
		var globalThis = requireGlobalThis();
		var isObject = requireIsObject();

		var document = globalThis.document;
		// typeof document.createElement is 'object' in old IE
		var EXISTS = isObject(document) && isObject(document.createElement);

		documentCreateElement = function (it) {
		  return EXISTS ? document.createElement(it) : {};
		};
		return documentCreateElement;
	}

	var ie8DomDefine;
	var hasRequiredIe8DomDefine;

	function requireIe8DomDefine () {
		if (hasRequiredIe8DomDefine) return ie8DomDefine;
		hasRequiredIe8DomDefine = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();
		var createElement = requireDocumentCreateElement();

		// Thanks to IE8 for its funny defineProperty
		ie8DomDefine = !DESCRIPTORS && !fails(function () {
		  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
		  return Object.defineProperty(createElement('div'), 'a', {
		    get: function () { return 7; }
		  }).a !== 7;
		});
		return ie8DomDefine;
	}

	var hasRequiredObjectGetOwnPropertyDescriptor;

	function requireObjectGetOwnPropertyDescriptor () {
		if (hasRequiredObjectGetOwnPropertyDescriptor) return objectGetOwnPropertyDescriptor;
		hasRequiredObjectGetOwnPropertyDescriptor = 1;
		var DESCRIPTORS = requireDescriptors();
		var call = requireFunctionCall();
		var propertyIsEnumerableModule = requireObjectPropertyIsEnumerable();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var toIndexedObject = requireToIndexedObject();
		var toPropertyKey = requireToPropertyKey();
		var hasOwn = requireHasOwnProperty();
		var IE8_DOM_DEFINE = requireIe8DomDefine();

		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// `Object.getOwnPropertyDescriptor` method
		// https://tc39.es/ecma262/#sec-object.getownpropertydescriptor
		objectGetOwnPropertyDescriptor.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
		  O = toIndexedObject(O);
		  P = toPropertyKey(P);
		  if (IE8_DOM_DEFINE) try {
		    return $getOwnPropertyDescriptor(O, P);
		  } catch (error) { /* empty */ }
		  if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
		};
		return objectGetOwnPropertyDescriptor;
	}

	var objectDefineProperty = {};

	var v8PrototypeDefineBug;
	var hasRequiredV8PrototypeDefineBug;

	function requireV8PrototypeDefineBug () {
		if (hasRequiredV8PrototypeDefineBug) return v8PrototypeDefineBug;
		hasRequiredV8PrototypeDefineBug = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();

		// V8 ~ Chrome 36-
		// https://bugs.chromium.org/p/v8/issues/detail?id=3334
		v8PrototypeDefineBug = DESCRIPTORS && fails(function () {
		  // eslint-disable-next-line es/no-object-defineproperty -- required for testing
		  return Object.defineProperty(function () { /* empty */ }, 'prototype', {
		    value: 42,
		    writable: false
		  }).prototype !== 42;
		});
		return v8PrototypeDefineBug;
	}

	var anObject;
	var hasRequiredAnObject;

	function requireAnObject () {
		if (hasRequiredAnObject) return anObject;
		hasRequiredAnObject = 1;
		var isObject = requireIsObject();

		var $String = String;
		var $TypeError = TypeError;

		// `Assert: Type(argument) is Object`
		anObject = function (argument) {
		  if (isObject(argument)) return argument;
		  throw new $TypeError($String(argument) + ' is not an object');
		};
		return anObject;
	}

	var hasRequiredObjectDefineProperty;

	function requireObjectDefineProperty () {
		if (hasRequiredObjectDefineProperty) return objectDefineProperty;
		hasRequiredObjectDefineProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var IE8_DOM_DEFINE = requireIe8DomDefine();
		var V8_PROTOTYPE_DEFINE_BUG = requireV8PrototypeDefineBug();
		var anObject = requireAnObject();
		var toPropertyKey = requireToPropertyKey();

		var $TypeError = TypeError;
		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var $defineProperty = Object.defineProperty;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
		var ENUMERABLE = 'enumerable';
		var CONFIGURABLE = 'configurable';
		var WRITABLE = 'writable';

		// `Object.defineProperty` method
		// https://tc39.es/ecma262/#sec-object.defineproperty
		objectDefineProperty.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
		  anObject(O);
		  P = toPropertyKey(P);
		  anObject(Attributes);
		  if (typeof O === 'function' && P === 'prototype' && 'value' in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
		    var current = $getOwnPropertyDescriptor(O, P);
		    if (current && current[WRITABLE]) {
		      O[P] = Attributes.value;
		      Attributes = {
		        configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
		        enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
		        writable: false
		      };
		    }
		  } return $defineProperty(O, P, Attributes);
		} : $defineProperty : function defineProperty(O, P, Attributes) {
		  anObject(O);
		  P = toPropertyKey(P);
		  anObject(Attributes);
		  if (IE8_DOM_DEFINE) try {
		    return $defineProperty(O, P, Attributes);
		  } catch (error) { /* empty */ }
		  if ('get' in Attributes || 'set' in Attributes) throw new $TypeError('Accessors not supported');
		  if ('value' in Attributes) O[P] = Attributes.value;
		  return O;
		};
		return objectDefineProperty;
	}

	var createNonEnumerableProperty;
	var hasRequiredCreateNonEnumerableProperty;

	function requireCreateNonEnumerableProperty () {
		if (hasRequiredCreateNonEnumerableProperty) return createNonEnumerableProperty;
		hasRequiredCreateNonEnumerableProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var definePropertyModule = requireObjectDefineProperty();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();

		createNonEnumerableProperty = DESCRIPTORS ? function (object, key, value) {
		  return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
		} : function (object, key, value) {
		  object[key] = value;
		  return object;
		};
		return createNonEnumerableProperty;
	}

	var makeBuiltIn = {exports: {}};

	var functionName;
	var hasRequiredFunctionName;

	function requireFunctionName () {
		if (hasRequiredFunctionName) return functionName;
		hasRequiredFunctionName = 1;
		var DESCRIPTORS = requireDescriptors();
		var hasOwn = requireHasOwnProperty();

		var FunctionPrototype = Function.prototype;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;

		var EXISTS = hasOwn(FunctionPrototype, 'name');
		// additional protection from minified / mangled / dropped function names
		var PROPER = EXISTS && (function something() { /* empty */ }).name === 'something';
		var CONFIGURABLE = EXISTS && (!DESCRIPTORS || (DESCRIPTORS && getDescriptor(FunctionPrototype, 'name').configurable));

		functionName = {
		  EXISTS: EXISTS,
		  PROPER: PROPER,
		  CONFIGURABLE: CONFIGURABLE
		};
		return functionName;
	}

	var inspectSource;
	var hasRequiredInspectSource;

	function requireInspectSource () {
		if (hasRequiredInspectSource) return inspectSource;
		hasRequiredInspectSource = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var isCallable = requireIsCallable();
		var store = requireSharedStore();

		var functionToString = uncurryThis(Function.toString);

		// this helper broken in `core-js@3.4.1-3.4.4`, so we can't use `shared` helper
		if (!isCallable(store.inspectSource)) {
		  store.inspectSource = function (it) {
		    return functionToString(it);
		  };
		}

		inspectSource = store.inspectSource;
		return inspectSource;
	}

	var weakMapBasicDetection;
	var hasRequiredWeakMapBasicDetection;

	function requireWeakMapBasicDetection () {
		if (hasRequiredWeakMapBasicDetection) return weakMapBasicDetection;
		hasRequiredWeakMapBasicDetection = 1;
		var globalThis = requireGlobalThis();
		var isCallable = requireIsCallable();

		var WeakMap = globalThis.WeakMap;

		weakMapBasicDetection = isCallable(WeakMap) && /native code/.test(String(WeakMap));
		return weakMapBasicDetection;
	}

	var sharedKey;
	var hasRequiredSharedKey;

	function requireSharedKey () {
		if (hasRequiredSharedKey) return sharedKey;
		hasRequiredSharedKey = 1;
		var shared = requireShared();
		var uid = requireUid();

		var keys = shared('keys');

		sharedKey = function (key) {
		  return keys[key] || (keys[key] = uid(key));
		};
		return sharedKey;
	}

	var hiddenKeys;
	var hasRequiredHiddenKeys;

	function requireHiddenKeys () {
		if (hasRequiredHiddenKeys) return hiddenKeys;
		hasRequiredHiddenKeys = 1;
		hiddenKeys = {};
		return hiddenKeys;
	}

	var internalState;
	var hasRequiredInternalState;

	function requireInternalState () {
		if (hasRequiredInternalState) return internalState;
		hasRequiredInternalState = 1;
		var NATIVE_WEAK_MAP = requireWeakMapBasicDetection();
		var globalThis = requireGlobalThis();
		var isObject = requireIsObject();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var hasOwn = requireHasOwnProperty();
		var shared = requireSharedStore();
		var sharedKey = requireSharedKey();
		var hiddenKeys = requireHiddenKeys();

		var OBJECT_ALREADY_INITIALIZED = 'Object already initialized';
		var TypeError = globalThis.TypeError;
		var WeakMap = globalThis.WeakMap;
		var set, get, has;

		var enforce = function (it) {
		  return has(it) ? get(it) : set(it, {});
		};

		var getterFor = function (TYPE) {
		  return function (it) {
		    var state;
		    if (!isObject(it) || (state = get(it)).type !== TYPE) {
		      throw new TypeError('Incompatible receiver, ' + TYPE + ' required');
		    } return state;
		  };
		};

		if (NATIVE_WEAK_MAP || shared.state) {
		  var store = shared.state || (shared.state = new WeakMap());
		  /* eslint-disable no-self-assign -- prototype methods protection */
		  store.get = store.get;
		  store.has = store.has;
		  store.set = store.set;
		  /* eslint-enable no-self-assign -- prototype methods protection */
		  set = function (it, metadata) {
		    if (store.has(it)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
		    metadata.facade = it;
		    store.set(it, metadata);
		    return metadata;
		  };
		  get = function (it) {
		    return store.get(it) || {};
		  };
		  has = function (it) {
		    return store.has(it);
		  };
		} else {
		  var STATE = sharedKey('state');
		  hiddenKeys[STATE] = true;
		  set = function (it, metadata) {
		    if (hasOwn(it, STATE)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
		    metadata.facade = it;
		    createNonEnumerableProperty(it, STATE, metadata);
		    return metadata;
		  };
		  get = function (it) {
		    return hasOwn(it, STATE) ? it[STATE] : {};
		  };
		  has = function (it) {
		    return hasOwn(it, STATE);
		  };
		}

		internalState = {
		  set: set,
		  get: get,
		  has: has,
		  enforce: enforce,
		  getterFor: getterFor
		};
		return internalState;
	}

	var hasRequiredMakeBuiltIn;

	function requireMakeBuiltIn () {
		if (hasRequiredMakeBuiltIn) return makeBuiltIn.exports;
		hasRequiredMakeBuiltIn = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var DESCRIPTORS = requireDescriptors();
		var CONFIGURABLE_FUNCTION_NAME = requireFunctionName().CONFIGURABLE;
		var inspectSource = requireInspectSource();
		var InternalStateModule = requireInternalState();

		var enforceInternalState = InternalStateModule.enforce;
		var getInternalState = InternalStateModule.get;
		var $String = String;
		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var defineProperty = Object.defineProperty;
		var stringSlice = uncurryThis(''.slice);
		var replace = uncurryThis(''.replace);
		var join = uncurryThis([].join);

		var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function () {
		  return defineProperty(function () { /* empty */ }, 'length', { value: 8 }).length !== 8;
		});

		var TEMPLATE = String(String).split('String');

		var makeBuiltIn$1 = makeBuiltIn.exports = function (value, name, options) {
		  if (stringSlice($String(name), 0, 7) === 'Symbol(') {
		    name = '[' + replace($String(name), /^Symbol\(([^)]*)\).*$/, '$1') + ']';
		  }
		  if (options && options.getter) name = 'get ' + name;
		  if (options && options.setter) name = 'set ' + name;
		  if (!hasOwn(value, 'name') || (CONFIGURABLE_FUNCTION_NAME && value.name !== name)) {
		    if (DESCRIPTORS) defineProperty(value, 'name', { value: name, configurable: true });
		    else value.name = name;
		  }
		  if (CONFIGURABLE_LENGTH && options && hasOwn(options, 'arity') && value.length !== options.arity) {
		    defineProperty(value, 'length', { value: options.arity });
		  }
		  try {
		    if (options && hasOwn(options, 'constructor') && options.constructor) {
		      if (DESCRIPTORS) defineProperty(value, 'prototype', { writable: false });
		    // in V8 ~ Chrome 53, prototypes of some methods, like `Array.prototype.values`, are non-writable
		    } else if (value.prototype) value.prototype = undefined;
		  } catch (error) { /* empty */ }
		  var state = enforceInternalState(value);
		  if (!hasOwn(state, 'source')) {
		    state.source = join(TEMPLATE, typeof name == 'string' ? name : '');
		  } return value;
		};

		// add fake Function#toString for correct work wrapped methods / constructors with methods like LoDash isNative
		// eslint-disable-next-line no-extend-native -- required
		Function.prototype.toString = makeBuiltIn$1(function toString() {
		  return isCallable(this) && getInternalState(this).source || inspectSource(this);
		}, 'toString');
		return makeBuiltIn.exports;
	}

	var defineBuiltIn;
	var hasRequiredDefineBuiltIn;

	function requireDefineBuiltIn () {
		if (hasRequiredDefineBuiltIn) return defineBuiltIn;
		hasRequiredDefineBuiltIn = 1;
		var isCallable = requireIsCallable();
		var definePropertyModule = requireObjectDefineProperty();
		var makeBuiltIn = requireMakeBuiltIn();
		var defineGlobalProperty = requireDefineGlobalProperty();

		defineBuiltIn = function (O, key, value, options) {
		  if (!options) options = {};
		  var simple = options.enumerable;
		  var name = options.name !== undefined ? options.name : key;
		  if (isCallable(value)) makeBuiltIn(value, name, options);
		  if (options.global) {
		    if (simple) O[key] = value;
		    else defineGlobalProperty(key, value);
		  } else {
		    try {
		      if (!options.unsafe) delete O[key];
		      else if (O[key]) simple = true;
		    } catch (error) { /* empty */ }
		    if (simple) O[key] = value;
		    else definePropertyModule.f(O, key, {
		      value: value,
		      enumerable: false,
		      configurable: !options.nonConfigurable,
		      writable: !options.nonWritable
		    });
		  } return O;
		};
		return defineBuiltIn;
	}

	var objectGetOwnPropertyNames = {};

	var mathTrunc;
	var hasRequiredMathTrunc;

	function requireMathTrunc () {
		if (hasRequiredMathTrunc) return mathTrunc;
		hasRequiredMathTrunc = 1;
		var ceil = Math.ceil;
		var floor = Math.floor;

		// `Math.trunc` method
		// https://tc39.es/ecma262/#sec-math.trunc
		// eslint-disable-next-line es/no-math-trunc -- safe
		mathTrunc = Math.trunc || function trunc(x) {
		  var n = +x;
		  return (n > 0 ? floor : ceil)(n);
		};
		return mathTrunc;
	}

	var toIntegerOrInfinity;
	var hasRequiredToIntegerOrInfinity;

	function requireToIntegerOrInfinity () {
		if (hasRequiredToIntegerOrInfinity) return toIntegerOrInfinity;
		hasRequiredToIntegerOrInfinity = 1;
		var trunc = requireMathTrunc();

		// `ToIntegerOrInfinity` abstract operation
		// https://tc39.es/ecma262/#sec-tointegerorinfinity
		toIntegerOrInfinity = function (argument) {
		  var number = +argument;
		  // eslint-disable-next-line no-self-compare -- NaN check
		  return number !== number || number === 0 ? 0 : trunc(number);
		};
		return toIntegerOrInfinity;
	}

	var toAbsoluteIndex;
	var hasRequiredToAbsoluteIndex;

	function requireToAbsoluteIndex () {
		if (hasRequiredToAbsoluteIndex) return toAbsoluteIndex;
		hasRequiredToAbsoluteIndex = 1;
		var toIntegerOrInfinity = requireToIntegerOrInfinity();

		var max = Math.max;
		var min = Math.min;

		// Helper for a popular repeating case of the spec:
		// Let integer be ? ToInteger(index).
		// If integer < 0, let result be max((length + integer), 0); else let result be min(integer, length).
		toAbsoluteIndex = function (index, length) {
		  var integer = toIntegerOrInfinity(index);
		  return integer < 0 ? max(integer + length, 0) : min(integer, length);
		};
		return toAbsoluteIndex;
	}

	var toLength;
	var hasRequiredToLength;

	function requireToLength () {
		if (hasRequiredToLength) return toLength;
		hasRequiredToLength = 1;
		var toIntegerOrInfinity = requireToIntegerOrInfinity();

		var min = Math.min;

		// `ToLength` abstract operation
		// https://tc39.es/ecma262/#sec-tolength
		toLength = function (argument) {
		  var len = toIntegerOrInfinity(argument);
		  return len > 0 ? min(len, 0x1FFFFFFFFFFFFF) : 0; // 2 ** 53 - 1 == 9007199254740991
		};
		return toLength;
	}

	var lengthOfArrayLike;
	var hasRequiredLengthOfArrayLike;

	function requireLengthOfArrayLike () {
		if (hasRequiredLengthOfArrayLike) return lengthOfArrayLike;
		hasRequiredLengthOfArrayLike = 1;
		var toLength = requireToLength();

		// `LengthOfArrayLike` abstract operation
		// https://tc39.es/ecma262/#sec-lengthofarraylike
		lengthOfArrayLike = function (obj) {
		  return toLength(obj.length);
		};
		return lengthOfArrayLike;
	}

	var arrayIncludes;
	var hasRequiredArrayIncludes;

	function requireArrayIncludes () {
		if (hasRequiredArrayIncludes) return arrayIncludes;
		hasRequiredArrayIncludes = 1;
		var toIndexedObject = requireToIndexedObject();
		var toAbsoluteIndex = requireToAbsoluteIndex();
		var lengthOfArrayLike = requireLengthOfArrayLike();

		// `Array.prototype.{ indexOf, includes }` methods implementation
		var createMethod = function (IS_INCLUDES) {
		  return function ($this, el, fromIndex) {
		    var O = toIndexedObject($this);
		    var length = lengthOfArrayLike(O);
		    if (length === 0) return !IS_INCLUDES && -1;
		    var index = toAbsoluteIndex(fromIndex, length);
		    var value;
		    // Array#includes uses SameValueZero equality algorithm
		    // eslint-disable-next-line no-self-compare -- NaN check
		    if (IS_INCLUDES && el !== el) while (length > index) {
		      value = O[index++];
		      // eslint-disable-next-line no-self-compare -- NaN check
		      if (value !== value) return true;
		    // Array#indexOf ignores holes, Array#includes - not
		    } else for (;length > index; index++) {
		      if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
		    } return !IS_INCLUDES && -1;
		  };
		};

		arrayIncludes = {
		  // `Array.prototype.includes` method
		  // https://tc39.es/ecma262/#sec-array.prototype.includes
		  includes: createMethod(true),
		  // `Array.prototype.indexOf` method
		  // https://tc39.es/ecma262/#sec-array.prototype.indexof
		  indexOf: createMethod(false)
		};
		return arrayIncludes;
	}

	var objectKeysInternal;
	var hasRequiredObjectKeysInternal;

	function requireObjectKeysInternal () {
		if (hasRequiredObjectKeysInternal) return objectKeysInternal;
		hasRequiredObjectKeysInternal = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var hasOwn = requireHasOwnProperty();
		var toIndexedObject = requireToIndexedObject();
		var indexOf = requireArrayIncludes().indexOf;
		var hiddenKeys = requireHiddenKeys();

		var push = uncurryThis([].push);

		objectKeysInternal = function (object, names) {
		  var O = toIndexedObject(object);
		  var i = 0;
		  var result = [];
		  var key;
		  for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
		  // Don't enum bug & hidden keys
		  while (names.length > i) if (hasOwn(O, key = names[i++])) {
		    ~indexOf(result, key) || push(result, key);
		  }
		  return result;
		};
		return objectKeysInternal;
	}

	var enumBugKeys;
	var hasRequiredEnumBugKeys;

	function requireEnumBugKeys () {
		if (hasRequiredEnumBugKeys) return enumBugKeys;
		hasRequiredEnumBugKeys = 1;
		// IE8- don't enum bug keys
		enumBugKeys = [
		  'constructor',
		  'hasOwnProperty',
		  'isPrototypeOf',
		  'propertyIsEnumerable',
		  'toLocaleString',
		  'toString',
		  'valueOf'
		];
		return enumBugKeys;
	}

	var hasRequiredObjectGetOwnPropertyNames;

	function requireObjectGetOwnPropertyNames () {
		if (hasRequiredObjectGetOwnPropertyNames) return objectGetOwnPropertyNames;
		hasRequiredObjectGetOwnPropertyNames = 1;
		var internalObjectKeys = requireObjectKeysInternal();
		var enumBugKeys = requireEnumBugKeys();

		var hiddenKeys = enumBugKeys.concat('length', 'prototype');

		// `Object.getOwnPropertyNames` method
		// https://tc39.es/ecma262/#sec-object.getownpropertynames
		// eslint-disable-next-line es/no-object-getownpropertynames -- safe
		objectGetOwnPropertyNames.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
		  return internalObjectKeys(O, hiddenKeys);
		};
		return objectGetOwnPropertyNames;
	}

	var objectGetOwnPropertySymbols = {};

	var hasRequiredObjectGetOwnPropertySymbols;

	function requireObjectGetOwnPropertySymbols () {
		if (hasRequiredObjectGetOwnPropertySymbols) return objectGetOwnPropertySymbols;
		hasRequiredObjectGetOwnPropertySymbols = 1;
		// eslint-disable-next-line es/no-object-getownpropertysymbols -- safe
		objectGetOwnPropertySymbols.f = Object.getOwnPropertySymbols;
		return objectGetOwnPropertySymbols;
	}

	var ownKeys$1;
	var hasRequiredOwnKeys;

	function requireOwnKeys () {
		if (hasRequiredOwnKeys) return ownKeys$1;
		hasRequiredOwnKeys = 1;
		var getBuiltIn = requireGetBuiltIn();
		var uncurryThis = requireFunctionUncurryThis();
		var getOwnPropertyNamesModule = requireObjectGetOwnPropertyNames();
		var getOwnPropertySymbolsModule = requireObjectGetOwnPropertySymbols();
		var anObject = requireAnObject();

		var concat = uncurryThis([].concat);

		// all object keys, includes non-enumerable and symbols
		ownKeys$1 = getBuiltIn('Reflect', 'ownKeys') || function ownKeys(it) {
		  var keys = getOwnPropertyNamesModule.f(anObject(it));
		  var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
		  return getOwnPropertySymbols ? concat(keys, getOwnPropertySymbols(it)) : keys;
		};
		return ownKeys$1;
	}

	var copyConstructorProperties;
	var hasRequiredCopyConstructorProperties;

	function requireCopyConstructorProperties () {
		if (hasRequiredCopyConstructorProperties) return copyConstructorProperties;
		hasRequiredCopyConstructorProperties = 1;
		var hasOwn = requireHasOwnProperty();
		var ownKeys = requireOwnKeys();
		var getOwnPropertyDescriptorModule = requireObjectGetOwnPropertyDescriptor();
		var definePropertyModule = requireObjectDefineProperty();

		copyConstructorProperties = function (target, source, exceptions) {
		  var keys = ownKeys(source);
		  var defineProperty = definePropertyModule.f;
		  var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
		  for (var i = 0; i < keys.length; i++) {
		    var key = keys[i];
		    if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
		      defineProperty(target, key, getOwnPropertyDescriptor(source, key));
		    }
		  }
		};
		return copyConstructorProperties;
	}

	var isForced_1;
	var hasRequiredIsForced;

	function requireIsForced () {
		if (hasRequiredIsForced) return isForced_1;
		hasRequiredIsForced = 1;
		var fails = requireFails();
		var isCallable = requireIsCallable();

		var replacement = /#|\.prototype\./;

		var isForced = function (feature, detection) {
		  var value = data[normalize(feature)];
		  return value === POLYFILL ? true
		    : value === NATIVE ? false
		    : isCallable(detection) ? fails(detection)
		    : !!detection;
		};

		var normalize = isForced.normalize = function (string) {
		  return String(string).replace(replacement, '.').toLowerCase();
		};

		var data = isForced.data = {};
		var NATIVE = isForced.NATIVE = 'N';
		var POLYFILL = isForced.POLYFILL = 'P';

		isForced_1 = isForced;
		return isForced_1;
	}

	var _export;
	var hasRequired_export;

	function require_export () {
		if (hasRequired_export) return _export;
		hasRequired_export = 1;
		var globalThis = requireGlobalThis();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var defineBuiltIn = requireDefineBuiltIn();
		var defineGlobalProperty = requireDefineGlobalProperty();
		var copyConstructorProperties = requireCopyConstructorProperties();
		var isForced = requireIsForced();

		/*
		  options.target         - name of the target object
		  options.global         - target is the global object
		  options.stat           - export as static methods of target
		  options.proto          - export as prototype methods of target
		  options.real           - real prototype method for the `pure` version
		  options.forced         - export even if the native feature is available
		  options.bind           - bind methods to the target, required for the `pure` version
		  options.wrap           - wrap constructors to preventing global pollution, required for the `pure` version
		  options.unsafe         - use the simple assignment of property instead of delete + defineProperty
		  options.sham           - add a flag to not completely full polyfills
		  options.enumerable     - export as enumerable property
		  options.dontCallGetSet - prevent calling a getter on target
		  options.name           - the .name of the function if it does not match the key
		*/
		_export = function (options, source) {
		  var TARGET = options.target;
		  var GLOBAL = options.global;
		  var STATIC = options.stat;
		  var FORCED, target, key, targetProperty, sourceProperty, descriptor;
		  if (GLOBAL) {
		    target = globalThis;
		  } else if (STATIC) {
		    target = globalThis[TARGET] || defineGlobalProperty(TARGET, {});
		  } else {
		    target = globalThis[TARGET] && globalThis[TARGET].prototype;
		  }
		  if (target) for (key in source) {
		    sourceProperty = source[key];
		    if (options.dontCallGetSet) {
		      descriptor = getOwnPropertyDescriptor(target, key);
		      targetProperty = descriptor && descriptor.value;
		    } else targetProperty = target[key];
		    FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? '.' : '#') + key, options.forced);
		    // contained in target
		    if (!FORCED && targetProperty !== undefined) {
		      if (typeof sourceProperty == typeof targetProperty) continue;
		      copyConstructorProperties(sourceProperty, targetProperty);
		    }
		    // add a flag to not completely full polyfills
		    if (options.sham || (targetProperty && targetProperty.sham)) {
		      createNonEnumerableProperty(sourceProperty, 'sham', true);
		    }
		    defineBuiltIn(target, key, sourceProperty, options);
		  }
		};
		return _export;
	}

	var toStringTagSupport;
	var hasRequiredToStringTagSupport;

	function requireToStringTagSupport () {
		if (hasRequiredToStringTagSupport) return toStringTagSupport;
		hasRequiredToStringTagSupport = 1;
		var wellKnownSymbol = requireWellKnownSymbol();

		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var test = {};

		test[TO_STRING_TAG] = 'z';

		toStringTagSupport = String(test) === '[object z]';
		return toStringTagSupport;
	}

	var classof;
	var hasRequiredClassof;

	function requireClassof () {
		if (hasRequiredClassof) return classof;
		hasRequiredClassof = 1;
		var TO_STRING_TAG_SUPPORT = requireToStringTagSupport();
		var isCallable = requireIsCallable();
		var classofRaw = requireClassofRaw();
		var wellKnownSymbol = requireWellKnownSymbol();

		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var $Object = Object;

		// ES3 wrong here
		var CORRECT_ARGUMENTS = classofRaw(function () { return arguments; }()) === 'Arguments';

		// fallback for IE11 Script Access Denied error
		var tryGet = function (it, key) {
		  try {
		    return it[key];
		  } catch (error) { /* empty */ }
		};

		// getting tag from ES6+ `Object.prototype.toString`
		classof = TO_STRING_TAG_SUPPORT ? classofRaw : function (it) {
		  var O, tag, result;
		  return it === undefined ? 'Undefined' : it === null ? 'Null'
		    // @@toStringTag case
		    : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == 'string' ? tag
		    // builtinTag case
		    : CORRECT_ARGUMENTS ? classofRaw(O)
		    // ES3 arguments fallback
		    : (result = classofRaw(O)) === 'Object' && isCallable(O.callee) ? 'Arguments' : result;
		};
		return classof;
	}

	var toString;
	var hasRequiredToString;

	function requireToString () {
		if (hasRequiredToString) return toString;
		hasRequiredToString = 1;
		var classof = requireClassof();

		var $String = String;

		toString = function (argument) {
		  if (classof(argument) === 'Symbol') throw new TypeError('Cannot convert a Symbol value to a string');
		  return $String(argument);
		};
		return toString;
	}

	var regexpFlags;
	var hasRequiredRegexpFlags;

	function requireRegexpFlags () {
		if (hasRequiredRegexpFlags) return regexpFlags;
		hasRequiredRegexpFlags = 1;
		var anObject = requireAnObject();

		// `RegExp.prototype.flags` getter implementation
		// https://tc39.es/ecma262/#sec-get-regexp.prototype.flags
		regexpFlags = function () {
		  var that = anObject(this);
		  var result = '';
		  if (that.hasIndices) result += 'd';
		  if (that.global) result += 'g';
		  if (that.ignoreCase) result += 'i';
		  if (that.multiline) result += 'm';
		  if (that.dotAll) result += 's';
		  if (that.unicode) result += 'u';
		  if (that.unicodeSets) result += 'v';
		  if (that.sticky) result += 'y';
		  return result;
		};
		return regexpFlags;
	}

	var regexpStickyHelpers;
	var hasRequiredRegexpStickyHelpers;

	function requireRegexpStickyHelpers () {
		if (hasRequiredRegexpStickyHelpers) return regexpStickyHelpers;
		hasRequiredRegexpStickyHelpers = 1;
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		// babel-minify and Closure Compiler transpiles RegExp('a', 'y') -> /a/y and it causes SyntaxError
		var $RegExp = globalThis.RegExp;

		var UNSUPPORTED_Y = fails(function () {
		  var re = $RegExp('a', 'y');
		  re.lastIndex = 2;
		  return re.exec('abcd') !== null;
		});

		// UC Browser bug
		// https://github.com/zloirock/core-js/issues/1008
		var MISSED_STICKY = UNSUPPORTED_Y || fails(function () {
		  return !$RegExp('a', 'y').sticky;
		});

		var BROKEN_CARET = UNSUPPORTED_Y || fails(function () {
		  // https://bugzilla.mozilla.org/show_bug.cgi?id=773687
		  var re = $RegExp('^r', 'gy');
		  re.lastIndex = 2;
		  return re.exec('str') !== null;
		});

		regexpStickyHelpers = {
		  BROKEN_CARET: BROKEN_CARET,
		  MISSED_STICKY: MISSED_STICKY,
		  UNSUPPORTED_Y: UNSUPPORTED_Y
		};
		return regexpStickyHelpers;
	}

	var objectDefineProperties = {};

	var objectKeys;
	var hasRequiredObjectKeys;

	function requireObjectKeys () {
		if (hasRequiredObjectKeys) return objectKeys;
		hasRequiredObjectKeys = 1;
		var internalObjectKeys = requireObjectKeysInternal();
		var enumBugKeys = requireEnumBugKeys();

		// `Object.keys` method
		// https://tc39.es/ecma262/#sec-object.keys
		// eslint-disable-next-line es/no-object-keys -- safe
		objectKeys = Object.keys || function keys(O) {
		  return internalObjectKeys(O, enumBugKeys);
		};
		return objectKeys;
	}

	var hasRequiredObjectDefineProperties;

	function requireObjectDefineProperties () {
		if (hasRequiredObjectDefineProperties) return objectDefineProperties;
		hasRequiredObjectDefineProperties = 1;
		var DESCRIPTORS = requireDescriptors();
		var V8_PROTOTYPE_DEFINE_BUG = requireV8PrototypeDefineBug();
		var definePropertyModule = requireObjectDefineProperty();
		var anObject = requireAnObject();
		var toIndexedObject = requireToIndexedObject();
		var objectKeys = requireObjectKeys();

		// `Object.defineProperties` method
		// https://tc39.es/ecma262/#sec-object.defineproperties
		// eslint-disable-next-line es/no-object-defineproperties -- safe
		objectDefineProperties.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
		  anObject(O);
		  var props = toIndexedObject(Properties);
		  var keys = objectKeys(Properties);
		  var length = keys.length;
		  var index = 0;
		  var key;
		  while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
		  return O;
		};
		return objectDefineProperties;
	}

	var html;
	var hasRequiredHtml;

	function requireHtml () {
		if (hasRequiredHtml) return html;
		hasRequiredHtml = 1;
		var getBuiltIn = requireGetBuiltIn();

		html = getBuiltIn('document', 'documentElement');
		return html;
	}

	var objectCreate;
	var hasRequiredObjectCreate;

	function requireObjectCreate () {
		if (hasRequiredObjectCreate) return objectCreate;
		hasRequiredObjectCreate = 1;
		/* global ActiveXObject -- old IE, WSH */
		var anObject = requireAnObject();
		var definePropertiesModule = requireObjectDefineProperties();
		var enumBugKeys = requireEnumBugKeys();
		var hiddenKeys = requireHiddenKeys();
		var html = requireHtml();
		var documentCreateElement = requireDocumentCreateElement();
		var sharedKey = requireSharedKey();

		var GT = '>';
		var LT = '<';
		var PROTOTYPE = 'prototype';
		var SCRIPT = 'script';
		var IE_PROTO = sharedKey('IE_PROTO');

		var EmptyConstructor = function () { /* empty */ };

		var scriptTag = function (content) {
		  return LT + SCRIPT + GT + content + LT + '/' + SCRIPT + GT;
		};

		// Create object with fake `null` prototype: use ActiveX Object with cleared prototype
		var NullProtoObjectViaActiveX = function (activeXDocument) {
		  activeXDocument.write(scriptTag(''));
		  activeXDocument.close();
		  var temp = activeXDocument.parentWindow.Object;
		  // eslint-disable-next-line no-useless-assignment -- avoid memory leak
		  activeXDocument = null;
		  return temp;
		};

		// Create object with fake `null` prototype: use iframe Object with cleared prototype
		var NullProtoObjectViaIFrame = function () {
		  // Thrash, waste and sodomy: IE GC bug
		  var iframe = documentCreateElement('iframe');
		  var JS = 'java' + SCRIPT + ':';
		  var iframeDocument;
		  iframe.style.display = 'none';
		  html.appendChild(iframe);
		  // https://github.com/zloirock/core-js/issues/475
		  iframe.src = String(JS);
		  iframeDocument = iframe.contentWindow.document;
		  iframeDocument.open();
		  iframeDocument.write(scriptTag('document.F=Object'));
		  iframeDocument.close();
		  return iframeDocument.F;
		};

		// Check for document.domain and active x support
		// No need to use active x approach when document.domain is not set
		// see https://github.com/es-shims/es5-shim/issues/150
		// variation of https://github.com/kitcambridge/es5-shim/commit/4f738ac066346
		// avoid IE GC bug
		var activeXDocument;
		var NullProtoObject = function () {
		  try {
		    activeXDocument = new ActiveXObject('htmlfile');
		  } catch (error) { /* ignore */ }
		  NullProtoObject = typeof document != 'undefined'
		    ? document.domain && activeXDocument
		      ? NullProtoObjectViaActiveX(activeXDocument) // old IE
		      : NullProtoObjectViaIFrame()
		    : NullProtoObjectViaActiveX(activeXDocument); // WSH
		  var length = enumBugKeys.length;
		  while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
		  return NullProtoObject();
		};

		hiddenKeys[IE_PROTO] = true;

		// `Object.create` method
		// https://tc39.es/ecma262/#sec-object.create
		// eslint-disable-next-line es/no-object-create -- safe
		objectCreate = Object.create || function create(O, Properties) {
		  var result;
		  if (O !== null) {
		    EmptyConstructor[PROTOTYPE] = anObject(O);
		    result = new EmptyConstructor();
		    EmptyConstructor[PROTOTYPE] = null;
		    // add "__proto__" for Object.getPrototypeOf polyfill
		    result[IE_PROTO] = O;
		  } else result = NullProtoObject();
		  return Properties === undefined ? result : definePropertiesModule.f(result, Properties);
		};
		return objectCreate;
	}

	var regexpUnsupportedDotAll;
	var hasRequiredRegexpUnsupportedDotAll;

	function requireRegexpUnsupportedDotAll () {
		if (hasRequiredRegexpUnsupportedDotAll) return regexpUnsupportedDotAll;
		hasRequiredRegexpUnsupportedDotAll = 1;
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		// babel-minify and Closure Compiler transpiles RegExp('.', 's') -> /./s and it causes SyntaxError
		var $RegExp = globalThis.RegExp;

		regexpUnsupportedDotAll = fails(function () {
		  var re = $RegExp('.', 's');
		  return !(re.dotAll && re.test('\n') && re.flags === 's');
		});
		return regexpUnsupportedDotAll;
	}

	var regexpUnsupportedNcg;
	var hasRequiredRegexpUnsupportedNcg;

	function requireRegexpUnsupportedNcg () {
		if (hasRequiredRegexpUnsupportedNcg) return regexpUnsupportedNcg;
		hasRequiredRegexpUnsupportedNcg = 1;
		var fails = requireFails();
		var globalThis = requireGlobalThis();

		// babel-minify and Closure Compiler transpiles RegExp('(?<a>b)', 'g') -> /(?<a>b)/g and it causes SyntaxError
		var $RegExp = globalThis.RegExp;

		regexpUnsupportedNcg = fails(function () {
		  var re = $RegExp('(?<a>b)', 'g');
		  return re.exec('b').groups.a !== 'b' ||
		    'b'.replace(re, '$<a>c') !== 'bc';
		});
		return regexpUnsupportedNcg;
	}

	var regexpExec;
	var hasRequiredRegexpExec;

	function requireRegexpExec () {
		if (hasRequiredRegexpExec) return regexpExec;
		hasRequiredRegexpExec = 1;
		/* eslint-disable regexp/no-empty-capturing-group, regexp/no-empty-group, regexp/no-lazy-ends -- testing */
		/* eslint-disable regexp/no-useless-quantifier -- testing */
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var toString = requireToString();
		var regexpFlags = requireRegexpFlags();
		var stickyHelpers = requireRegexpStickyHelpers();
		var shared = requireShared();
		var create = requireObjectCreate();
		var getInternalState = requireInternalState().get;
		var UNSUPPORTED_DOT_ALL = requireRegexpUnsupportedDotAll();
		var UNSUPPORTED_NCG = requireRegexpUnsupportedNcg();

		var nativeReplace = shared('native-string-replace', String.prototype.replace);
		var nativeExec = RegExp.prototype.exec;
		var patchedExec = nativeExec;
		var charAt = uncurryThis(''.charAt);
		var indexOf = uncurryThis(''.indexOf);
		var replace = uncurryThis(''.replace);
		var stringSlice = uncurryThis(''.slice);

		var UPDATES_LAST_INDEX_WRONG = (function () {
		  var re1 = /a/;
		  var re2 = /b*/g;
		  call(nativeExec, re1, 'a');
		  call(nativeExec, re2, 'a');
		  return re1.lastIndex !== 0 || re2.lastIndex !== 0;
		})();

		var UNSUPPORTED_Y = stickyHelpers.BROKEN_CARET;

		// nonparticipating capturing group, copied from es5-shim's String#split patch.
		var NPCG_INCLUDED = /()??/.exec('')[1] !== undefined;

		var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG;

		if (PATCH) {
		  patchedExec = function exec(string) {
		    var re = this;
		    var state = getInternalState(re);
		    var str = toString(string);
		    var raw = state.raw;
		    var result, reCopy, lastIndex, match, i, object, group;

		    if (raw) {
		      raw.lastIndex = re.lastIndex;
		      result = call(patchedExec, raw, str);
		      re.lastIndex = raw.lastIndex;
		      return result;
		    }

		    var groups = state.groups;
		    var sticky = UNSUPPORTED_Y && re.sticky;
		    var flags = call(regexpFlags, re);
		    var source = re.source;
		    var charsAdded = 0;
		    var strCopy = str;

		    if (sticky) {
		      flags = replace(flags, 'y', '');
		      if (indexOf(flags, 'g') === -1) {
		        flags += 'g';
		      }

		      strCopy = stringSlice(str, re.lastIndex);
		      // Support anchored sticky behavior.
		      if (re.lastIndex > 0 && (!re.multiline || re.multiline && charAt(str, re.lastIndex - 1) !== '\n')) {
		        source = '(?: ' + source + ')';
		        strCopy = ' ' + strCopy;
		        charsAdded++;
		      }
		      // ^(? + rx + ) is needed, in combination with some str slicing, to
		      // simulate the 'y' flag.
		      reCopy = new RegExp('^(?:' + source + ')', flags);
		    }

		    if (NPCG_INCLUDED) {
		      reCopy = new RegExp('^' + source + '$(?!\\s)', flags);
		    }
		    if (UPDATES_LAST_INDEX_WRONG) lastIndex = re.lastIndex;

		    match = call(nativeExec, sticky ? reCopy : re, strCopy);

		    if (sticky) {
		      if (match) {
		        match.input = stringSlice(match.input, charsAdded);
		        match[0] = stringSlice(match[0], charsAdded);
		        match.index = re.lastIndex;
		        re.lastIndex += match[0].length;
		      } else re.lastIndex = 0;
		    } else if (UPDATES_LAST_INDEX_WRONG && match) {
		      re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
		    }
		    if (NPCG_INCLUDED && match && match.length > 1) {
		      // Fix browsers whose `exec` methods don't consistently return `undefined`
		      // for NPCG, like IE8. NOTE: This doesn't work for /(.?)?/
		      call(nativeReplace, match[0], reCopy, function () {
		        for (i = 1; i < arguments.length - 2; i++) {
		          if (arguments[i] === undefined) match[i] = undefined;
		        }
		      });
		    }

		    if (match && groups) {
		      match.groups = object = create(null);
		      for (i = 0; i < groups.length; i++) {
		        group = groups[i];
		        object[group[0]] = match[group[1]];
		      }
		    }

		    return match;
		  };
		}

		regexpExec = patchedExec;
		return regexpExec;
	}

	var hasRequiredEs_regexp_exec;

	function requireEs_regexp_exec () {
		if (hasRequiredEs_regexp_exec) return es_regexp_exec;
		hasRequiredEs_regexp_exec = 1;
		var $ = require_export();
		var exec = requireRegexpExec();

		// `RegExp.prototype.exec` method
		// https://tc39.es/ecma262/#sec-regexp.prototype.exec
		$({ target: 'RegExp', proto: true, forced: /./.exec !== exec }, {
		  exec: exec
		});
		return es_regexp_exec;
	}

	requireEs_regexp_exec();

	var es_string_match = {};

	var fixRegexpWellKnownSymbolLogic;
	var hasRequiredFixRegexpWellKnownSymbolLogic;

	function requireFixRegexpWellKnownSymbolLogic () {
		if (hasRequiredFixRegexpWellKnownSymbolLogic) return fixRegexpWellKnownSymbolLogic;
		hasRequiredFixRegexpWellKnownSymbolLogic = 1;
		// TODO: Remove from `core-js@4` since it's moved to entry points
		requireEs_regexp_exec();
		var call = requireFunctionCall();
		var defineBuiltIn = requireDefineBuiltIn();
		var regexpExec = requireRegexpExec();
		var fails = requireFails();
		var wellKnownSymbol = requireWellKnownSymbol();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();

		var SPECIES = wellKnownSymbol('species');
		var RegExpPrototype = RegExp.prototype;

		fixRegexpWellKnownSymbolLogic = function (KEY, exec, FORCED, SHAM) {
		  var SYMBOL = wellKnownSymbol(KEY);

		  var DELEGATES_TO_SYMBOL = !fails(function () {
		    // String methods call symbol-named RegExp methods
		    var O = {};
		    O[SYMBOL] = function () { return 7; };
		    return ''[KEY](O) !== 7;
		  });

		  var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function () {
		    // Symbol-named RegExp methods call .exec
		    var execCalled = false;
		    var re = /a/;

		    if (KEY === 'split') {
		      // We can't use real regex here since it causes deoptimization
		      // and serious performance degradation in V8
		      // https://github.com/zloirock/core-js/issues/306
		      re = {};
		      // RegExp[@@split] doesn't call the regex's exec method, but first creates
		      // a new one. We need to return the patched regex when creating the new one.
		      re.constructor = {};
		      re.constructor[SPECIES] = function () { return re; };
		      re.flags = '';
		      re[SYMBOL] = /./[SYMBOL];
		    }

		    re.exec = function () {
		      execCalled = true;
		      return null;
		    };

		    re[SYMBOL]('');
		    return !execCalled;
		  });

		  if (
		    !DELEGATES_TO_SYMBOL ||
		    !DELEGATES_TO_EXEC ||
		    FORCED
		  ) {
		    var nativeRegExpMethod = /./[SYMBOL];
		    var methods = exec(SYMBOL, ''[KEY], function (nativeMethod, regexp, str, arg2, forceStringMethod) {
		      var $exec = regexp.exec;
		      if ($exec === regexpExec || $exec === RegExpPrototype.exec) {
		        if (DELEGATES_TO_SYMBOL && !forceStringMethod) {
		          // The native String method already delegates to @@method (this
		          // polyfilled function), leasing to infinite recursion.
		          // We avoid it by directly calling the native @@method method.
		          return { done: true, value: call(nativeRegExpMethod, regexp, str, arg2) };
		        }
		        return { done: true, value: call(nativeMethod, str, regexp, arg2) };
		      }
		      return { done: false };
		    });

		    defineBuiltIn(String.prototype, KEY, methods[0]);
		    defineBuiltIn(RegExpPrototype, SYMBOL, methods[1]);
		  }

		  if (SHAM) createNonEnumerableProperty(RegExpPrototype[SYMBOL], 'sham', true);
		};
		return fixRegexpWellKnownSymbolLogic;
	}

	var stringMultibyte;
	var hasRequiredStringMultibyte;

	function requireStringMultibyte () {
		if (hasRequiredStringMultibyte) return stringMultibyte;
		hasRequiredStringMultibyte = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var toString = requireToString();
		var requireObjectCoercible = requireRequireObjectCoercible();

		var charAt = uncurryThis(''.charAt);
		var charCodeAt = uncurryThis(''.charCodeAt);
		var stringSlice = uncurryThis(''.slice);

		var createMethod = function (CONVERT_TO_STRING) {
		  return function ($this, pos) {
		    var S = toString(requireObjectCoercible($this));
		    var position = toIntegerOrInfinity(pos);
		    var size = S.length;
		    var first, second;
		    if (position < 0 || position >= size) return CONVERT_TO_STRING ? '' : undefined;
		    first = charCodeAt(S, position);
		    return first < 0xD800 || first > 0xDBFF || position + 1 === size
		      || (second = charCodeAt(S, position + 1)) < 0xDC00 || second > 0xDFFF
		        ? CONVERT_TO_STRING
		          ? charAt(S, position)
		          : first
		        : CONVERT_TO_STRING
		          ? stringSlice(S, position, position + 2)
		          : (first - 0xD800 << 10) + (second - 0xDC00) + 0x10000;
		  };
		};

		stringMultibyte = {
		  // `String.prototype.codePointAt` method
		  // https://tc39.es/ecma262/#sec-string.prototype.codepointat
		  codeAt: createMethod(false),
		  // `String.prototype.at` method
		  // https://github.com/mathiasbynens/String.prototype.at
		  charAt: createMethod(true)
		};
		return stringMultibyte;
	}

	var advanceStringIndex;
	var hasRequiredAdvanceStringIndex;

	function requireAdvanceStringIndex () {
		if (hasRequiredAdvanceStringIndex) return advanceStringIndex;
		hasRequiredAdvanceStringIndex = 1;
		var charAt = requireStringMultibyte().charAt;

		// `AdvanceStringIndex` abstract operation
		// https://tc39.es/ecma262/#sec-advancestringindex
		advanceStringIndex = function (S, index, unicode) {
		  return index + (unicode ? charAt(S, index).length : 1);
		};
		return advanceStringIndex;
	}

	var regexpFlagsDetection;
	var hasRequiredRegexpFlagsDetection;

	function requireRegexpFlagsDetection () {
		if (hasRequiredRegexpFlagsDetection) return regexpFlagsDetection;
		hasRequiredRegexpFlagsDetection = 1;
		var globalThis = requireGlobalThis();
		var fails = requireFails();

		// babel-minify and Closure Compiler transpiles RegExp('.', 'd') -> /./d and it causes SyntaxError
		var RegExp = globalThis.RegExp;

		var FLAGS_GETTER_IS_CORRECT = !fails(function () {
		  var INDICES_SUPPORT = true;
		  try {
		    RegExp('.', 'd');
		  } catch (error) {
		    INDICES_SUPPORT = false;
		  }

		  var O = {};
		  // modern V8 bug
		  var calls = '';
		  var expected = INDICES_SUPPORT ? 'dgimsy' : 'gimsy';

		  var addGetter = function (key, chr) {
		    // eslint-disable-next-line es/no-object-defineproperty -- safe
		    Object.defineProperty(O, key, { get: function () {
		      calls += chr;
		      return true;
		    } });
		  };

		  var pairs = {
		    dotAll: 's',
		    global: 'g',
		    ignoreCase: 'i',
		    multiline: 'm',
		    sticky: 'y'
		  };

		  if (INDICES_SUPPORT) pairs.hasIndices = 'd';

		  for (var key in pairs) addGetter(key, pairs[key]);

		  // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		  var result = Object.getOwnPropertyDescriptor(RegExp.prototype, 'flags').get.call(O);

		  return result !== expected || calls !== expected;
		});

		regexpFlagsDetection = { correct: FLAGS_GETTER_IS_CORRECT };
		return regexpFlagsDetection;
	}

	var regexpGetFlags;
	var hasRequiredRegexpGetFlags;

	function requireRegexpGetFlags () {
		if (hasRequiredRegexpGetFlags) return regexpGetFlags;
		hasRequiredRegexpGetFlags = 1;
		var call = requireFunctionCall();
		var hasOwn = requireHasOwnProperty();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var regExpFlagsDetection = requireRegexpFlagsDetection();
		var regExpFlagsGetterImplementation = requireRegexpFlags();

		var RegExpPrototype = RegExp.prototype;

		regexpGetFlags = regExpFlagsDetection.correct ? function (it) {
		  return it.flags;
		} : function (it) {
		  return (!regExpFlagsDetection.correct && isPrototypeOf(RegExpPrototype, it) && !hasOwn(it, 'flags'))
		    ? call(regExpFlagsGetterImplementation, it)
		    : it.flags;
		};
		return regexpGetFlags;
	}

	var regexpExecAbstract;
	var hasRequiredRegexpExecAbstract;

	function requireRegexpExecAbstract () {
		if (hasRequiredRegexpExecAbstract) return regexpExecAbstract;
		hasRequiredRegexpExecAbstract = 1;
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var isCallable = requireIsCallable();
		var classof = requireClassofRaw();
		var regexpExec = requireRegexpExec();

		var $TypeError = TypeError;

		// `RegExpExec` abstract operation
		// https://tc39.es/ecma262/#sec-regexpexec
		regexpExecAbstract = function (R, S) {
		  var exec = R.exec;
		  if (isCallable(exec)) {
		    var result = call(exec, R, S);
		    if (result !== null) anObject(result);
		    return result;
		  }
		  if (classof(R) === 'RegExp') return call(regexpExec, R, S);
		  throw new $TypeError('RegExp#exec called on incompatible receiver');
		};
		return regexpExecAbstract;
	}

	var hasRequiredEs_string_match;

	function requireEs_string_match () {
		if (hasRequiredEs_string_match) return es_string_match;
		hasRequiredEs_string_match = 1;
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var fixRegExpWellKnownSymbolLogic = requireFixRegexpWellKnownSymbolLogic();
		var anObject = requireAnObject();
		var isObject = requireIsObject();
		var toLength = requireToLength();
		var toString = requireToString();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var getMethod = requireGetMethod();
		var advanceStringIndex = requireAdvanceStringIndex();
		var getRegExpFlags = requireRegexpGetFlags();
		var regExpExec = requireRegexpExecAbstract();

		var stringIndexOf = uncurryThis(''.indexOf);

		// @@match logic
		fixRegExpWellKnownSymbolLogic('match', function (MATCH, nativeMatch, maybeCallNative) {
		  return [
		    // `String.prototype.match` method
		    // https://tc39.es/ecma262/#sec-string.prototype.match
		    function match(regexp) {
		      var O = requireObjectCoercible(this);
		      var matcher = isObject(regexp) ? getMethod(regexp, MATCH) : undefined;
		      return matcher ? call(matcher, regexp, O) : new RegExp(regexp)[MATCH](toString(O));
		    },
		    // `RegExp.prototype[@@match]` method
		    // https://tc39.es/ecma262/#sec-regexp.prototype-@@match
		    function (string) {
		      var rx = anObject(this);
		      var S = toString(string);
		      var res = maybeCallNative(nativeMatch, rx, S);

		      if (res.done) return res.value;

		      var flags = toString(getRegExpFlags(rx));

		      if (stringIndexOf(flags, 'g') === -1) return regExpExec(rx, S);

		      var fullUnicode = stringIndexOf(flags, 'u') !== -1;
		      rx.lastIndex = 0;
		      var A = [];
		      var n = 0;
		      var result;
		      while ((result = regExpExec(rx, S)) !== null) {
		        var matchStr = toString(result[0]);
		        A[n] = matchStr;
		        if (matchStr === '') rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
		        n++;
		      }
		      return n === 0 ? null : A;
		    }
		  ];
		});
		return es_string_match;
	}

	requireEs_string_match();

	var es_string_replace = {};

	var functionApply;
	var hasRequiredFunctionApply;

	function requireFunctionApply () {
		if (hasRequiredFunctionApply) return functionApply;
		hasRequiredFunctionApply = 1;
		var NATIVE_BIND = requireFunctionBindNative();

		var FunctionPrototype = Function.prototype;
		var apply = FunctionPrototype.apply;
		var call = FunctionPrototype.call;

		// eslint-disable-next-line es/no-function-prototype-bind, es/no-reflect -- safe
		functionApply = typeof Reflect == 'object' && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function () {
		  return call.apply(apply, arguments);
		});
		return functionApply;
	}

	var getSubstitution;
	var hasRequiredGetSubstitution;

	function requireGetSubstitution () {
		if (hasRequiredGetSubstitution) return getSubstitution;
		hasRequiredGetSubstitution = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toObject = requireToObject();

		var floor = Math.floor;
		var charAt = uncurryThis(''.charAt);
		var replace = uncurryThis(''.replace);
		var stringSlice = uncurryThis(''.slice);
		// eslint-disable-next-line redos/no-vulnerable -- safe
		var SUBSTITUTION_SYMBOLS = /\$([$&'`]|\d{1,2}|<[^>]*>)/g;
		var SUBSTITUTION_SYMBOLS_NO_NAMED = /\$([$&'`]|\d{1,2})/g;

		// `GetSubstitution` abstract operation
		// https://tc39.es/ecma262/#sec-getsubstitution
		getSubstitution = function (matched, str, position, captures, namedCaptures, replacement) {
		  var tailPos = position + matched.length;
		  var m = captures.length;
		  var symbols = SUBSTITUTION_SYMBOLS_NO_NAMED;
		  if (namedCaptures !== undefined) {
		    namedCaptures = toObject(namedCaptures);
		    symbols = SUBSTITUTION_SYMBOLS;
		  }
		  return replace(replacement, symbols, function (match, ch) {
		    var capture;
		    switch (charAt(ch, 0)) {
		      case '$': return '$';
		      case '&': return matched;
		      case '`': return stringSlice(str, 0, position);
		      case "'": return stringSlice(str, tailPos);
		      case '<':
		        capture = namedCaptures[stringSlice(ch, 1, -1)];
		        break;
		      default: // \d\d?
		        var n = +ch;
		        if (n === 0) return match;
		        if (n > m) {
		          var f = floor(n / 10);
		          if (f === 0) return match;
		          if (f <= m) return captures[f - 1] === undefined ? charAt(ch, 1) : captures[f - 1] + charAt(ch, 1);
		          return match;
		        }
		        capture = captures[n - 1];
		    }
		    return capture === undefined ? '' : capture;
		  });
		};
		return getSubstitution;
	}

	var hasRequiredEs_string_replace;

	function requireEs_string_replace () {
		if (hasRequiredEs_string_replace) return es_string_replace;
		hasRequiredEs_string_replace = 1;
		var apply = requireFunctionApply();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var fixRegExpWellKnownSymbolLogic = requireFixRegexpWellKnownSymbolLogic();
		var fails = requireFails();
		var anObject = requireAnObject();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var toLength = requireToLength();
		var toString = requireToString();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var advanceStringIndex = requireAdvanceStringIndex();
		var getMethod = requireGetMethod();
		var getSubstitution = requireGetSubstitution();
		var getRegExpFlags = requireRegexpGetFlags();
		var regExpExec = requireRegexpExecAbstract();
		var wellKnownSymbol = requireWellKnownSymbol();

		var REPLACE = wellKnownSymbol('replace');
		var max = Math.max;
		var min = Math.min;
		var concat = uncurryThis([].concat);
		var push = uncurryThis([].push);
		var stringIndexOf = uncurryThis(''.indexOf);
		var stringSlice = uncurryThis(''.slice);

		var maybeToString = function (it) {
		  return it === undefined ? it : String(it);
		};

		// IE <= 11 replaces $0 with the whole match, as if it was $&
		// https://stackoverflow.com/questions/6024666/getting-ie-to-replace-a-regex-with-the-literal-string-0
		var REPLACE_KEEPS_$0 = (function () {
		  // eslint-disable-next-line regexp/prefer-escape-replacement-dollar-char -- required for testing
		  return 'a'.replace(/./, '$0') === '$0';
		})();

		// Safari <= 13.0.3(?) substitutes nth capture where n>m with an empty string
		var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = (function () {
		  if (/./[REPLACE]) {
		    return /./[REPLACE]('a', '$0') === '';
		  }
		  return false;
		})();

		var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function () {
		  var re = /./;
		  re.exec = function () {
		    var result = [];
		    result.groups = { a: '7' };
		    return result;
		  };
		  // eslint-disable-next-line regexp/no-useless-dollar-replacements -- false positive
		  return ''.replace(re, '$<a>') !== '7';
		});

		// @@replace logic
		fixRegExpWellKnownSymbolLogic('replace', function (_, nativeReplace, maybeCallNative) {
		  var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? '$' : '$0';

		  return [
		    // `String.prototype.replace` method
		    // https://tc39.es/ecma262/#sec-string.prototype.replace
		    function replace(searchValue, replaceValue) {
		      var O = requireObjectCoercible(this);
		      var replacer = isObject(searchValue) ? getMethod(searchValue, REPLACE) : undefined;
		      return replacer
		        ? call(replacer, searchValue, O, replaceValue)
		        : call(nativeReplace, toString(O), searchValue, replaceValue);
		    },
		    // `RegExp.prototype[@@replace]` method
		    // https://tc39.es/ecma262/#sec-regexp.prototype-@@replace
		    function (string, replaceValue) {
		      var rx = anObject(this);
		      var S = toString(string);

		      if (
		        typeof replaceValue == 'string' &&
		        stringIndexOf(replaceValue, UNSAFE_SUBSTITUTE) === -1 &&
		        stringIndexOf(replaceValue, '$<') === -1
		      ) {
		        var res = maybeCallNative(nativeReplace, rx, S, replaceValue);
		        if (res.done) return res.value;
		      }

		      var functionalReplace = isCallable(replaceValue);
		      if (!functionalReplace) replaceValue = toString(replaceValue);

		      var flags = toString(getRegExpFlags(rx));
		      var global = stringIndexOf(flags, 'g') !== -1;
		      var fullUnicode;
		      if (global) {
		        fullUnicode = stringIndexOf(flags, 'u') !== -1;
		        rx.lastIndex = 0;
		      }

		      var results = [];
		      var result;
		      while (true) {
		        result = regExpExec(rx, S);
		        if (result === null) break;

		        push(results, result);
		        if (!global) break;

		        var matchStr = toString(result[0]);
		        if (matchStr === '') rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
		      }

		      var accumulatedResult = '';
		      var nextSourcePosition = 0;
		      for (var i = 0; i < results.length; i++) {
		        result = results[i];

		        var matched = toString(result[0]);
		        var position = max(min(toIntegerOrInfinity(result.index), S.length), 0);
		        var captures = [];
		        var replacement;
		        // NOTE: This is equivalent to
		        //   captures = result.slice(1).map(maybeToString)
		        // but for some reason `nativeSlice.call(result, 1, result.length)` (called in
		        // the slice polyfill when slicing native arrays) "doesn't work" in safari 9 and
		        // causes a crash (https://pastebin.com/N21QzeQA) when trying to debug it.
		        for (var j = 1; j < result.length; j++) push(captures, maybeToString(result[j]));
		        var namedCaptures = result.groups;
		        if (functionalReplace) {
		          var replacerArgs = concat([matched], captures, position, S);
		          if (namedCaptures !== undefined) push(replacerArgs, namedCaptures);
		          replacement = toString(apply(replaceValue, undefined, replacerArgs));
		        } else {
		          replacement = getSubstitution(matched, S, position, captures, namedCaptures, replaceValue);
		        }
		        if (position >= nextSourcePosition) {
		          accumulatedResult += stringSlice(S, nextSourcePosition, position) + replacement;
		          nextSourcePosition = position + matched.length;
		        }
		      }

		      return accumulatedResult + stringSlice(S, nextSourcePosition);
		    }
		  ];
		}, !REPLACE_SUPPORTS_NAMED_GROUPS || !REPLACE_KEEPS_$0 || REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE);
		return es_string_replace;
	}

	requireEs_string_replace();

	var es_weakMap = {};

	var es_weakMap_constructor = {};

	var freezing;
	var hasRequiredFreezing;

	function requireFreezing () {
		if (hasRequiredFreezing) return freezing;
		hasRequiredFreezing = 1;
		var fails = requireFails();

		freezing = !fails(function () {
		  // eslint-disable-next-line es/no-object-isextensible, es/no-object-preventextensions -- required for testing
		  return Object.isExtensible(Object.preventExtensions({}));
		});
		return freezing;
	}

	var defineBuiltIns;
	var hasRequiredDefineBuiltIns;

	function requireDefineBuiltIns () {
		if (hasRequiredDefineBuiltIns) return defineBuiltIns;
		hasRequiredDefineBuiltIns = 1;
		var defineBuiltIn = requireDefineBuiltIn();

		defineBuiltIns = function (target, src, options) {
		  for (var key in src) defineBuiltIn(target, key, src[key], options);
		  return target;
		};
		return defineBuiltIns;
	}

	var internalMetadata = {exports: {}};

	var objectGetOwnPropertyNamesExternal = {};

	var arraySlice;
	var hasRequiredArraySlice;

	function requireArraySlice () {
		if (hasRequiredArraySlice) return arraySlice;
		hasRequiredArraySlice = 1;
		var uncurryThis = requireFunctionUncurryThis();

		arraySlice = uncurryThis([].slice);
		return arraySlice;
	}

	var hasRequiredObjectGetOwnPropertyNamesExternal;

	function requireObjectGetOwnPropertyNamesExternal () {
		if (hasRequiredObjectGetOwnPropertyNamesExternal) return objectGetOwnPropertyNamesExternal;
		hasRequiredObjectGetOwnPropertyNamesExternal = 1;
		/* eslint-disable es/no-object-getownpropertynames -- safe */
		var classof = requireClassofRaw();
		var toIndexedObject = requireToIndexedObject();
		var $getOwnPropertyNames = requireObjectGetOwnPropertyNames().f;
		var arraySlice = requireArraySlice();

		var windowNames = typeof window == 'object' && window && Object.getOwnPropertyNames
		  ? Object.getOwnPropertyNames(window) : [];

		var getWindowNames = function (it) {
		  try {
		    return $getOwnPropertyNames(it);
		  } catch (error) {
		    return arraySlice(windowNames);
		  }
		};

		// fallback for IE11 buggy Object.getOwnPropertyNames with iframe and window
		objectGetOwnPropertyNamesExternal.f = function getOwnPropertyNames(it) {
		  return windowNames && classof(it) === 'Window'
		    ? getWindowNames(it)
		    : $getOwnPropertyNames(toIndexedObject(it));
		};
		return objectGetOwnPropertyNamesExternal;
	}

	var arrayBufferNonExtensible;
	var hasRequiredArrayBufferNonExtensible;

	function requireArrayBufferNonExtensible () {
		if (hasRequiredArrayBufferNonExtensible) return arrayBufferNonExtensible;
		hasRequiredArrayBufferNonExtensible = 1;
		// FF26- bug: ArrayBuffers are non-extensible, but Object.isExtensible does not report it
		var fails = requireFails();

		arrayBufferNonExtensible = fails(function () {
		  if (typeof ArrayBuffer == 'function') {
		    var buffer = new ArrayBuffer(8);
		    // eslint-disable-next-line es/no-object-isextensible, es/no-object-defineproperty -- safe
		    if (Object.isExtensible(buffer)) Object.defineProperty(buffer, 'a', { value: 8 });
		  }
		});
		return arrayBufferNonExtensible;
	}

	var objectIsExtensible;
	var hasRequiredObjectIsExtensible;

	function requireObjectIsExtensible () {
		if (hasRequiredObjectIsExtensible) return objectIsExtensible;
		hasRequiredObjectIsExtensible = 1;
		var fails = requireFails();
		var isObject = requireIsObject();
		var classof = requireClassofRaw();
		var ARRAY_BUFFER_NON_EXTENSIBLE = requireArrayBufferNonExtensible();

		// eslint-disable-next-line es/no-object-isextensible -- safe
		var $isExtensible = Object.isExtensible;
		var FAILS_ON_PRIMITIVES = fails(function () { });

		// `Object.isExtensible` method
		// https://tc39.es/ecma262/#sec-object.isextensible
		objectIsExtensible = (FAILS_ON_PRIMITIVES || ARRAY_BUFFER_NON_EXTENSIBLE) ? function isExtensible(it) {
		  if (!isObject(it)) return false;
		  if (ARRAY_BUFFER_NON_EXTENSIBLE && classof(it) === 'ArrayBuffer') return false;
		  return $isExtensible ? $isExtensible(it) : true;
		} : $isExtensible;
		return objectIsExtensible;
	}

	var hasRequiredInternalMetadata;

	function requireInternalMetadata () {
		if (hasRequiredInternalMetadata) return internalMetadata.exports;
		hasRequiredInternalMetadata = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThis();
		var hiddenKeys = requireHiddenKeys();
		var isObject = requireIsObject();
		var hasOwn = requireHasOwnProperty();
		var defineProperty = requireObjectDefineProperty().f;
		var getOwnPropertyNamesModule = requireObjectGetOwnPropertyNames();
		var getOwnPropertyNamesExternalModule = requireObjectGetOwnPropertyNamesExternal();
		var isExtensible = requireObjectIsExtensible();
		var uid = requireUid();
		var FREEZING = requireFreezing();

		var REQUIRED = false;
		var METADATA = uid('meta');
		var id = 0;

		var setMetadata = function (it) {
		  defineProperty(it, METADATA, { value: {
		    objectID: 'O' + id++, // object ID
		    weakData: {}          // weak collections IDs
		  } });
		};

		var fastKey = function (it, create) {
		  // return a primitive with prefix
		  if (!isObject(it)) return typeof it == 'symbol' ? it : (typeof it == 'string' ? 'S' : 'P') + it;
		  if (!hasOwn(it, METADATA)) {
		    // can't set metadata to uncaught frozen object
		    if (!isExtensible(it)) return 'F';
		    // not necessary to add metadata
		    if (!create) return 'E';
		    // add missing metadata
		    setMetadata(it);
		  // return object ID
		  } return it[METADATA].objectID;
		};

		var getWeakData = function (it, create) {
		  if (!hasOwn(it, METADATA)) {
		    // can't set metadata to uncaught frozen object
		    if (!isExtensible(it)) return true;
		    // not necessary to add metadata
		    if (!create) return false;
		    // add missing metadata
		    setMetadata(it);
		  // return the store of weak collections IDs
		  } return it[METADATA].weakData;
		};

		// add metadata on freeze-family methods calling
		var onFreeze = function (it) {
		  if (FREEZING && REQUIRED && isExtensible(it) && !hasOwn(it, METADATA)) setMetadata(it);
		  return it;
		};

		var enable = function () {
		  meta.enable = function () { /* empty */ };
		  REQUIRED = true;
		  var getOwnPropertyNames = getOwnPropertyNamesModule.f;
		  var splice = uncurryThis([].splice);
		  var test = {};
		  test[METADATA] = 1;

		  // prevent exposing of metadata key
		  if (getOwnPropertyNames(test).length) {
		    getOwnPropertyNamesModule.f = function (it) {
		      var result = getOwnPropertyNames(it);
		      for (var i = 0, length = result.length; i < length; i++) {
		        if (result[i] === METADATA) {
		          splice(result, i, 1);
		          break;
		        }
		      } return result;
		    };

		    $({ target: 'Object', stat: true, forced: true }, {
		      getOwnPropertyNames: getOwnPropertyNamesExternalModule.f
		    });
		  }
		};

		var meta = internalMetadata.exports = {
		  enable: enable,
		  fastKey: fastKey,
		  getWeakData: getWeakData,
		  onFreeze: onFreeze
		};

		hiddenKeys[METADATA] = true;
		return internalMetadata.exports;
	}

	var functionUncurryThisClause;
	var hasRequiredFunctionUncurryThisClause;

	function requireFunctionUncurryThisClause () {
		if (hasRequiredFunctionUncurryThisClause) return functionUncurryThisClause;
		hasRequiredFunctionUncurryThisClause = 1;
		var classofRaw = requireClassofRaw();
		var uncurryThis = requireFunctionUncurryThis();

		functionUncurryThisClause = function (fn) {
		  // Nashorn bug:
		  //   https://github.com/zloirock/core-js/issues/1128
		  //   https://github.com/zloirock/core-js/issues/1130
		  if (classofRaw(fn) === 'Function') return uncurryThis(fn);
		};
		return functionUncurryThisClause;
	}

	var functionBindContext;
	var hasRequiredFunctionBindContext;

	function requireFunctionBindContext () {
		if (hasRequiredFunctionBindContext) return functionBindContext;
		hasRequiredFunctionBindContext = 1;
		var uncurryThis = requireFunctionUncurryThisClause();
		var aCallable = requireACallable();
		var NATIVE_BIND = requireFunctionBindNative();

		var bind = uncurryThis(uncurryThis.bind);

		// optional / simple context binding
		functionBindContext = function (fn, that) {
		  aCallable(fn);
		  return that === undefined ? fn : NATIVE_BIND ? bind(fn, that) : function (/* ...args */) {
		    return fn.apply(that, arguments);
		  };
		};
		return functionBindContext;
	}

	var iterators;
	var hasRequiredIterators;

	function requireIterators () {
		if (hasRequiredIterators) return iterators;
		hasRequiredIterators = 1;
		iterators = {};
		return iterators;
	}

	var isArrayIteratorMethod;
	var hasRequiredIsArrayIteratorMethod;

	function requireIsArrayIteratorMethod () {
		if (hasRequiredIsArrayIteratorMethod) return isArrayIteratorMethod;
		hasRequiredIsArrayIteratorMethod = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var Iterators = requireIterators();

		var ITERATOR = wellKnownSymbol('iterator');
		var ArrayPrototype = Array.prototype;

		// check on default Array iterator
		isArrayIteratorMethod = function (it) {
		  return it !== undefined && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
		};
		return isArrayIteratorMethod;
	}

	var getIteratorMethod;
	var hasRequiredGetIteratorMethod;

	function requireGetIteratorMethod () {
		if (hasRequiredGetIteratorMethod) return getIteratorMethod;
		hasRequiredGetIteratorMethod = 1;
		var classof = requireClassof();
		var getMethod = requireGetMethod();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var Iterators = requireIterators();
		var wellKnownSymbol = requireWellKnownSymbol();

		var ITERATOR = wellKnownSymbol('iterator');

		getIteratorMethod = function (it) {
		  if (!isNullOrUndefined(it)) return getMethod(it, ITERATOR)
		    || getMethod(it, '@@iterator')
		    || Iterators[classof(it)];
		};
		return getIteratorMethod;
	}

	var getIterator;
	var hasRequiredGetIterator;

	function requireGetIterator () {
		if (hasRequiredGetIterator) return getIterator;
		hasRequiredGetIterator = 1;
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var tryToString = requireTryToString();
		var getIteratorMethod = requireGetIteratorMethod();

		var $TypeError = TypeError;

		getIterator = function (argument, usingIterator) {
		  var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
		  if (aCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
		  throw new $TypeError(tryToString(argument) + ' is not iterable');
		};
		return getIterator;
	}

	var iteratorClose;
	var hasRequiredIteratorClose;

	function requireIteratorClose () {
		if (hasRequiredIteratorClose) return iteratorClose;
		hasRequiredIteratorClose = 1;
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var getMethod = requireGetMethod();

		iteratorClose = function (iterator, kind, value) {
		  var innerResult, innerError;
		  anObject(iterator);
		  try {
		    innerResult = getMethod(iterator, 'return');
		    if (!innerResult) {
		      if (kind === 'throw') throw value;
		      return value;
		    }
		    innerResult = call(innerResult, iterator);
		  } catch (error) {
		    innerError = true;
		    innerResult = error;
		  }
		  if (kind === 'throw') throw value;
		  if (innerError) throw innerResult;
		  anObject(innerResult);
		  return value;
		};
		return iteratorClose;
	}

	var iterate;
	var hasRequiredIterate;

	function requireIterate () {
		if (hasRequiredIterate) return iterate;
		hasRequiredIterate = 1;
		var bind = requireFunctionBindContext();
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var tryToString = requireTryToString();
		var isArrayIteratorMethod = requireIsArrayIteratorMethod();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var getIterator = requireGetIterator();
		var getIteratorMethod = requireGetIteratorMethod();
		var iteratorClose = requireIteratorClose();

		var $TypeError = TypeError;

		var Result = function (stopped, result) {
		  this.stopped = stopped;
		  this.result = result;
		};

		var ResultPrototype = Result.prototype;

		iterate = function (iterable, unboundFunction, options) {
		  var that = options && options.that;
		  var AS_ENTRIES = !!(options && options.AS_ENTRIES);
		  var IS_RECORD = !!(options && options.IS_RECORD);
		  var IS_ITERATOR = !!(options && options.IS_ITERATOR);
		  var INTERRUPTED = !!(options && options.INTERRUPTED);
		  var fn = bind(unboundFunction, that);
		  var iterator, iterFn, index, length, result, next, step;

		  var stop = function (condition) {
		    if (iterator) iteratorClose(iterator, 'normal');
		    return new Result(true, condition);
		  };

		  var callFn = function (value) {
		    if (AS_ENTRIES) {
		      anObject(value);
		      return INTERRUPTED ? fn(value[0], value[1], stop) : fn(value[0], value[1]);
		    } return INTERRUPTED ? fn(value, stop) : fn(value);
		  };

		  if (IS_RECORD) {
		    iterator = iterable.iterator;
		  } else if (IS_ITERATOR) {
		    iterator = iterable;
		  } else {
		    iterFn = getIteratorMethod(iterable);
		    if (!iterFn) throw new $TypeError(tryToString(iterable) + ' is not iterable');
		    // optimisation for array iterators
		    if (isArrayIteratorMethod(iterFn)) {
		      for (index = 0, length = lengthOfArrayLike(iterable); length > index; index++) {
		        result = callFn(iterable[index]);
		        if (result && isPrototypeOf(ResultPrototype, result)) return result;
		      } return new Result(false);
		    }
		    iterator = getIterator(iterable, iterFn);
		  }

		  next = IS_RECORD ? iterable.next : iterator.next;
		  while (!(step = call(next, iterator)).done) {
		    try {
		      result = callFn(step.value);
		    } catch (error) {
		      iteratorClose(iterator, 'throw', error);
		    }
		    if (typeof result == 'object' && result && isPrototypeOf(ResultPrototype, result)) return result;
		  } return new Result(false);
		};
		return iterate;
	}

	var anInstance;
	var hasRequiredAnInstance;

	function requireAnInstance () {
		if (hasRequiredAnInstance) return anInstance;
		hasRequiredAnInstance = 1;
		var isPrototypeOf = requireObjectIsPrototypeOf();

		var $TypeError = TypeError;

		anInstance = function (it, Prototype) {
		  if (isPrototypeOf(Prototype, it)) return it;
		  throw new $TypeError('Incorrect invocation');
		};
		return anInstance;
	}

	var checkCorrectnessOfIteration;
	var hasRequiredCheckCorrectnessOfIteration;

	function requireCheckCorrectnessOfIteration () {
		if (hasRequiredCheckCorrectnessOfIteration) return checkCorrectnessOfIteration;
		hasRequiredCheckCorrectnessOfIteration = 1;
		var wellKnownSymbol = requireWellKnownSymbol();

		var ITERATOR = wellKnownSymbol('iterator');
		var SAFE_CLOSING = false;

		try {
		  var called = 0;
		  var iteratorWithReturn = {
		    next: function () {
		      return { done: !!called++ };
		    },
		    'return': function () {
		      SAFE_CLOSING = true;
		    }
		  };
		  iteratorWithReturn[ITERATOR] = function () {
		    return this;
		  };
		  // eslint-disable-next-line es/no-array-from, no-throw-literal -- required for testing
		  Array.from(iteratorWithReturn, function () { throw 2; });
		} catch (error) { /* empty */ }

		checkCorrectnessOfIteration = function (exec, SKIP_CLOSING) {
		  try {
		    if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
		  } catch (error) { return false; } // workaround of old WebKit + `eval` bug
		  var ITERATION_SUPPORT = false;
		  try {
		    var object = {};
		    object[ITERATOR] = function () {
		      return {
		        next: function () {
		          return { done: ITERATION_SUPPORT = true };
		        }
		      };
		    };
		    exec(object);
		  } catch (error) { /* empty */ }
		  return ITERATION_SUPPORT;
		};
		return checkCorrectnessOfIteration;
	}

	var setToStringTag;
	var hasRequiredSetToStringTag;

	function requireSetToStringTag () {
		if (hasRequiredSetToStringTag) return setToStringTag;
		hasRequiredSetToStringTag = 1;
		var defineProperty = requireObjectDefineProperty().f;
		var hasOwn = requireHasOwnProperty();
		var wellKnownSymbol = requireWellKnownSymbol();

		var TO_STRING_TAG = wellKnownSymbol('toStringTag');

		setToStringTag = function (target, TAG, STATIC) {
		  if (target && !STATIC) target = target.prototype;
		  if (target && !hasOwn(target, TO_STRING_TAG)) {
		    defineProperty(target, TO_STRING_TAG, { configurable: true, value: TAG });
		  }
		};
		return setToStringTag;
	}

	var functionUncurryThisAccessor;
	var hasRequiredFunctionUncurryThisAccessor;

	function requireFunctionUncurryThisAccessor () {
		if (hasRequiredFunctionUncurryThisAccessor) return functionUncurryThisAccessor;
		hasRequiredFunctionUncurryThisAccessor = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var aCallable = requireACallable();

		functionUncurryThisAccessor = function (object, key, method) {
		  try {
		    // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		    return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
		  } catch (error) { /* empty */ }
		};
		return functionUncurryThisAccessor;
	}

	var isPossiblePrototype;
	var hasRequiredIsPossiblePrototype;

	function requireIsPossiblePrototype () {
		if (hasRequiredIsPossiblePrototype) return isPossiblePrototype;
		hasRequiredIsPossiblePrototype = 1;
		var isObject = requireIsObject();

		isPossiblePrototype = function (argument) {
		  return isObject(argument) || argument === null;
		};
		return isPossiblePrototype;
	}

	var aPossiblePrototype;
	var hasRequiredAPossiblePrototype;

	function requireAPossiblePrototype () {
		if (hasRequiredAPossiblePrototype) return aPossiblePrototype;
		hasRequiredAPossiblePrototype = 1;
		var isPossiblePrototype = requireIsPossiblePrototype();

		var $String = String;
		var $TypeError = TypeError;

		aPossiblePrototype = function (argument) {
		  if (isPossiblePrototype(argument)) return argument;
		  throw new $TypeError("Can't set " + $String(argument) + ' as a prototype');
		};
		return aPossiblePrototype;
	}

	var objectSetPrototypeOf;
	var hasRequiredObjectSetPrototypeOf;

	function requireObjectSetPrototypeOf () {
		if (hasRequiredObjectSetPrototypeOf) return objectSetPrototypeOf;
		hasRequiredObjectSetPrototypeOf = 1;
		/* eslint-disable no-proto -- safe */
		var uncurryThisAccessor = requireFunctionUncurryThisAccessor();
		var isObject = requireIsObject();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var aPossiblePrototype = requireAPossiblePrototype();

		// `Object.setPrototypeOf` method
		// https://tc39.es/ecma262/#sec-object.setprototypeof
		// Works with __proto__ only. Old v8 can't work with null proto objects.
		// eslint-disable-next-line es/no-object-setprototypeof -- safe
		objectSetPrototypeOf = Object.setPrototypeOf || ('__proto__' in {} ? function () {
		  var CORRECT_SETTER = false;
		  var test = {};
		  var setter;
		  try {
		    setter = uncurryThisAccessor(Object.prototype, '__proto__', 'set');
		    setter(test, []);
		    CORRECT_SETTER = test instanceof Array;
		  } catch (error) { /* empty */ }
		  return function setPrototypeOf(O, proto) {
		    requireObjectCoercible(O);
		    aPossiblePrototype(proto);
		    if (!isObject(O)) return O;
		    if (CORRECT_SETTER) setter(O, proto);
		    else O.__proto__ = proto;
		    return O;
		  };
		}() : undefined);
		return objectSetPrototypeOf;
	}

	var inheritIfRequired;
	var hasRequiredInheritIfRequired;

	function requireInheritIfRequired () {
		if (hasRequiredInheritIfRequired) return inheritIfRequired;
		hasRequiredInheritIfRequired = 1;
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var setPrototypeOf = requireObjectSetPrototypeOf();

		// makes subclassing work correct for wrapped built-ins
		inheritIfRequired = function ($this, dummy, Wrapper) {
		  var NewTarget, NewTargetPrototype;
		  if (
		    // it can work only with native `setPrototypeOf`
		    setPrototypeOf &&
		    // we haven't completely correct pre-ES6 way for getting `new.target`, so use this
		    isCallable(NewTarget = dummy.constructor) &&
		    NewTarget !== Wrapper &&
		    isObject(NewTargetPrototype = NewTarget.prototype) &&
		    NewTargetPrototype !== Wrapper.prototype
		  ) setPrototypeOf($this, NewTargetPrototype);
		  return $this;
		};
		return inheritIfRequired;
	}

	var collection;
	var hasRequiredCollection;

	function requireCollection () {
		if (hasRequiredCollection) return collection;
		hasRequiredCollection = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var uncurryThis = requireFunctionUncurryThis();
		var isForced = requireIsForced();
		var defineBuiltIn = requireDefineBuiltIn();
		var InternalMetadataModule = requireInternalMetadata();
		var iterate = requireIterate();
		var anInstance = requireAnInstance();
		var isCallable = requireIsCallable();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var isObject = requireIsObject();
		var fails = requireFails();
		var checkCorrectnessOfIteration = requireCheckCorrectnessOfIteration();
		var setToStringTag = requireSetToStringTag();
		var inheritIfRequired = requireInheritIfRequired();

		collection = function (CONSTRUCTOR_NAME, wrapper, common) {
		  var IS_MAP = CONSTRUCTOR_NAME.indexOf('Map') !== -1;
		  var IS_WEAK = CONSTRUCTOR_NAME.indexOf('Weak') !== -1;
		  var ADDER = IS_MAP ? 'set' : 'add';
		  var NativeConstructor = globalThis[CONSTRUCTOR_NAME];
		  var NativePrototype = NativeConstructor && NativeConstructor.prototype;
		  var Constructor = NativeConstructor;
		  var exported = {};

		  var fixMethod = function (KEY) {
		    var uncurriedNativeMethod = uncurryThis(NativePrototype[KEY]);
		    defineBuiltIn(NativePrototype, KEY,
		      KEY === 'add' ? function add(value) {
		        uncurriedNativeMethod(this, value === 0 ? 0 : value);
		        return this;
		      } : KEY === 'delete' ? function (key) {
		        return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
		      } : KEY === 'get' ? function get(key) {
		        return IS_WEAK && !isObject(key) ? undefined : uncurriedNativeMethod(this, key === 0 ? 0 : key);
		      } : KEY === 'has' ? function has(key) {
		        return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
		      } : function set(key, value) {
		        uncurriedNativeMethod(this, key === 0 ? 0 : key, value);
		        return this;
		      }
		    );
		  };

		  var REPLACE = isForced(
		    CONSTRUCTOR_NAME,
		    !isCallable(NativeConstructor) || !(IS_WEAK || NativePrototype.forEach && !fails(function () {
		      new NativeConstructor().entries().next();
		    }))
		  );

		  if (REPLACE) {
		    // create collection constructor
		    Constructor = common.getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER);
		    InternalMetadataModule.enable();
		  } else if (isForced(CONSTRUCTOR_NAME, true)) {
		    var instance = new Constructor();
		    // early implementations not supports chaining
		    var HASNT_CHAINING = instance[ADDER](IS_WEAK ? {} : -0, 1) !== instance;
		    // V8 ~ Chromium 40- weak-collections throws on primitives, but should return false
		    var THROWS_ON_PRIMITIVES = fails(function () { instance.has(1); });
		    // most early implementations doesn't supports iterables, most modern - not close it correctly
		    // eslint-disable-next-line no-new -- required for testing
		    var ACCEPT_ITERABLES = checkCorrectnessOfIteration(function (iterable) { new NativeConstructor(iterable); });
		    // for early implementations -0 and +0 not the same
		    var BUGGY_ZERO = !IS_WEAK && fails(function () {
		      // V8 ~ Chromium 42- fails only with 5+ elements
		      var $instance = new NativeConstructor();
		      var index = 5;
		      while (index--) $instance[ADDER](index, index);
		      return !$instance.has(-0);
		    });

		    if (!ACCEPT_ITERABLES) {
		      Constructor = wrapper(function (dummy, iterable) {
		        anInstance(dummy, NativePrototype);
		        var that = inheritIfRequired(new NativeConstructor(), dummy, Constructor);
		        if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], { that: that, AS_ENTRIES: IS_MAP });
		        return that;
		      });
		      Constructor.prototype = NativePrototype;
		      NativePrototype.constructor = Constructor;
		    }

		    if (THROWS_ON_PRIMITIVES || BUGGY_ZERO) {
		      fixMethod('delete');
		      fixMethod('has');
		      IS_MAP && fixMethod('get');
		    }

		    if (BUGGY_ZERO || HASNT_CHAINING) fixMethod(ADDER);

		    // weak collections should not contains .clear method
		    if (IS_WEAK && NativePrototype.clear) delete NativePrototype.clear;
		  }

		  exported[CONSTRUCTOR_NAME] = Constructor;
		  $({ global: true, constructor: true, forced: Constructor !== NativeConstructor }, exported);

		  setToStringTag(Constructor, CONSTRUCTOR_NAME);

		  if (!IS_WEAK) common.setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP);

		  return Constructor;
		};
		return collection;
	}

	var isArray;
	var hasRequiredIsArray;

	function requireIsArray () {
		if (hasRequiredIsArray) return isArray;
		hasRequiredIsArray = 1;
		var classof = requireClassofRaw();

		// `IsArray` abstract operation
		// https://tc39.es/ecma262/#sec-isarray
		// eslint-disable-next-line es/no-array-isarray -- safe
		isArray = Array.isArray || function isArray(argument) {
		  return classof(argument) === 'Array';
		};
		return isArray;
	}

	var isConstructor;
	var hasRequiredIsConstructor;

	function requireIsConstructor () {
		if (hasRequiredIsConstructor) return isConstructor;
		hasRequiredIsConstructor = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var classof = requireClassof();
		var getBuiltIn = requireGetBuiltIn();
		var inspectSource = requireInspectSource();

		var noop = function () { /* empty */ };
		var construct = getBuiltIn('Reflect', 'construct');
		var constructorRegExp = /^\s*(?:class|function)\b/;
		var exec = uncurryThis(constructorRegExp.exec);
		var INCORRECT_TO_STRING = !constructorRegExp.test(noop);

		var isConstructorModern = function isConstructor(argument) {
		  if (!isCallable(argument)) return false;
		  try {
		    construct(noop, [], argument);
		    return true;
		  } catch (error) {
		    return false;
		  }
		};

		var isConstructorLegacy = function isConstructor(argument) {
		  if (!isCallable(argument)) return false;
		  switch (classof(argument)) {
		    case 'AsyncFunction':
		    case 'GeneratorFunction':
		    case 'AsyncGeneratorFunction': return false;
		  }
		  try {
		    // we can't check .prototype since constructors produced by .bind haven't it
		    // `Function#toString` throws on some built-it function in some legacy engines
		    // (for example, `DOMQuad` and similar in FF41-)
		    return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
		  } catch (error) {
		    return true;
		  }
		};

		isConstructorLegacy.sham = true;

		// `IsConstructor` abstract operation
		// https://tc39.es/ecma262/#sec-isconstructor
		isConstructor = !construct || fails(function () {
		  var called;
		  return isConstructorModern(isConstructorModern.call)
		    || !isConstructorModern(Object)
		    || !isConstructorModern(function () { called = true; })
		    || called;
		}) ? isConstructorLegacy : isConstructorModern;
		return isConstructor;
	}

	var arraySpeciesConstructor;
	var hasRequiredArraySpeciesConstructor;

	function requireArraySpeciesConstructor () {
		if (hasRequiredArraySpeciesConstructor) return arraySpeciesConstructor;
		hasRequiredArraySpeciesConstructor = 1;
		var isArray = requireIsArray();
		var isConstructor = requireIsConstructor();
		var isObject = requireIsObject();
		var wellKnownSymbol = requireWellKnownSymbol();

		var SPECIES = wellKnownSymbol('species');
		var $Array = Array;

		// a part of `ArraySpeciesCreate` abstract operation
		// https://tc39.es/ecma262/#sec-arrayspeciescreate
		arraySpeciesConstructor = function (originalArray) {
		  var C;
		  if (isArray(originalArray)) {
		    C = originalArray.constructor;
		    // cross-realm fallback
		    if (isConstructor(C) && (C === $Array || isArray(C.prototype))) C = undefined;
		    else if (isObject(C)) {
		      C = C[SPECIES];
		      if (C === null) C = undefined;
		    }
		  } return C === undefined ? $Array : C;
		};
		return arraySpeciesConstructor;
	}

	var arraySpeciesCreate;
	var hasRequiredArraySpeciesCreate;

	function requireArraySpeciesCreate () {
		if (hasRequiredArraySpeciesCreate) return arraySpeciesCreate;
		hasRequiredArraySpeciesCreate = 1;
		var arraySpeciesConstructor = requireArraySpeciesConstructor();

		// `ArraySpeciesCreate` abstract operation
		// https://tc39.es/ecma262/#sec-arrayspeciescreate
		arraySpeciesCreate = function (originalArray, length) {
		  return new (arraySpeciesConstructor(originalArray))(length === 0 ? 0 : length);
		};
		return arraySpeciesCreate;
	}

	var arrayIteration;
	var hasRequiredArrayIteration;

	function requireArrayIteration () {
		if (hasRequiredArrayIteration) return arrayIteration;
		hasRequiredArrayIteration = 1;
		var bind = requireFunctionBindContext();
		var uncurryThis = requireFunctionUncurryThis();
		var IndexedObject = requireIndexedObject();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var arraySpeciesCreate = requireArraySpeciesCreate();

		var push = uncurryThis([].push);

		// `Array.prototype.{ forEach, map, filter, some, every, find, findIndex, filterReject }` methods implementation
		var createMethod = function (TYPE) {
		  var IS_MAP = TYPE === 1;
		  var IS_FILTER = TYPE === 2;
		  var IS_SOME = TYPE === 3;
		  var IS_EVERY = TYPE === 4;
		  var IS_FIND_INDEX = TYPE === 6;
		  var IS_FILTER_REJECT = TYPE === 7;
		  var NO_HOLES = TYPE === 5 || IS_FIND_INDEX;
		  return function ($this, callbackfn, that, specificCreate) {
		    var O = toObject($this);
		    var self = IndexedObject(O);
		    var length = lengthOfArrayLike(self);
		    var boundFunction = bind(callbackfn, that);
		    var index = 0;
		    var create = specificCreate || arraySpeciesCreate;
		    var target = IS_MAP ? create($this, length) : IS_FILTER || IS_FILTER_REJECT ? create($this, 0) : undefined;
		    var value, result;
		    for (;length > index; index++) if (NO_HOLES || index in self) {
		      value = self[index];
		      result = boundFunction(value, index, O);
		      if (TYPE) {
		        if (IS_MAP) target[index] = result; // map
		        else if (result) switch (TYPE) {
		          case 3: return true;              // some
		          case 5: return value;             // find
		          case 6: return index;             // findIndex
		          case 2: push(target, value);      // filter
		        } else switch (TYPE) {
		          case 4: return false;             // every
		          case 7: push(target, value);      // filterReject
		        }
		      }
		    }
		    return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
		  };
		};

		arrayIteration = {
		  // `Array.prototype.forEach` method
		  // https://tc39.es/ecma262/#sec-array.prototype.foreach
		  forEach: createMethod(0),
		  // `Array.prototype.map` method
		  // https://tc39.es/ecma262/#sec-array.prototype.map
		  map: createMethod(1),
		  // `Array.prototype.filter` method
		  // https://tc39.es/ecma262/#sec-array.prototype.filter
		  filter: createMethod(2),
		  // `Array.prototype.some` method
		  // https://tc39.es/ecma262/#sec-array.prototype.some
		  some: createMethod(3),
		  // `Array.prototype.every` method
		  // https://tc39.es/ecma262/#sec-array.prototype.every
		  every: createMethod(4),
		  // `Array.prototype.find` method
		  // https://tc39.es/ecma262/#sec-array.prototype.find
		  find: createMethod(5),
		  // `Array.prototype.findIndex` method
		  // https://tc39.es/ecma262/#sec-array.prototype.findIndex
		  findIndex: createMethod(6),
		  // `Array.prototype.filterReject` method
		  // https://github.com/tc39/proposal-array-filtering
		  filterReject: createMethod(7)
		};
		return arrayIteration;
	}

	var collectionWeak;
	var hasRequiredCollectionWeak;

	function requireCollectionWeak () {
		if (hasRequiredCollectionWeak) return collectionWeak;
		hasRequiredCollectionWeak = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var defineBuiltIns = requireDefineBuiltIns();
		var getWeakData = requireInternalMetadata().getWeakData;
		var anInstance = requireAnInstance();
		var anObject = requireAnObject();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var isObject = requireIsObject();
		var iterate = requireIterate();
		var ArrayIterationModule = requireArrayIteration();
		var hasOwn = requireHasOwnProperty();
		var InternalStateModule = requireInternalState();

		var setInternalState = InternalStateModule.set;
		var internalStateGetterFor = InternalStateModule.getterFor;
		var find = ArrayIterationModule.find;
		var findIndex = ArrayIterationModule.findIndex;
		var splice = uncurryThis([].splice);
		var id = 0;

		// fallback for uncaught frozen keys
		var uncaughtFrozenStore = function (state) {
		  return state.frozen || (state.frozen = new UncaughtFrozenStore());
		};

		var UncaughtFrozenStore = function () {
		  this.entries = [];
		};

		var findUncaughtFrozen = function (store, key) {
		  return find(store.entries, function (it) {
		    return it[0] === key;
		  });
		};

		UncaughtFrozenStore.prototype = {
		  get: function (key) {
		    var entry = findUncaughtFrozen(this, key);
		    if (entry) return entry[1];
		  },
		  has: function (key) {
		    return !!findUncaughtFrozen(this, key);
		  },
		  set: function (key, value) {
		    var entry = findUncaughtFrozen(this, key);
		    if (entry) entry[1] = value;
		    else this.entries.push([key, value]);
		  },
		  'delete': function (key) {
		    var index = findIndex(this.entries, function (it) {
		      return it[0] === key;
		    });
		    if (~index) splice(this.entries, index, 1);
		    return !!~index;
		  }
		};

		collectionWeak = {
		  getConstructor: function (wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER) {
		    var Constructor = wrapper(function (that, iterable) {
		      anInstance(that, Prototype);
		      setInternalState(that, {
		        type: CONSTRUCTOR_NAME,
		        id: id++,
		        frozen: null
		      });
		      if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], { that: that, AS_ENTRIES: IS_MAP });
		    });

		    var Prototype = Constructor.prototype;

		    var getInternalState = internalStateGetterFor(CONSTRUCTOR_NAME);

		    var define = function (that, key, value) {
		      var state = getInternalState(that);
		      var data = getWeakData(anObject(key), true);
		      if (data === true) uncaughtFrozenStore(state).set(key, value);
		      else data[state.id] = value;
		      return that;
		    };

		    defineBuiltIns(Prototype, {
		      // `{ WeakMap, WeakSet }.prototype.delete(key)` methods
		      // https://tc39.es/ecma262/#sec-weakmap.prototype.delete
		      // https://tc39.es/ecma262/#sec-weakset.prototype.delete
		      'delete': function (key) {
		        var state = getInternalState(this);
		        if (!isObject(key)) return false;
		        var data = getWeakData(key);
		        if (data === true) return uncaughtFrozenStore(state)['delete'](key);
		        return data && hasOwn(data, state.id) && delete data[state.id];
		      },
		      // `{ WeakMap, WeakSet }.prototype.has(key)` methods
		      // https://tc39.es/ecma262/#sec-weakmap.prototype.has
		      // https://tc39.es/ecma262/#sec-weakset.prototype.has
		      has: function has(key) {
		        var state = getInternalState(this);
		        if (!isObject(key)) return false;
		        var data = getWeakData(key);
		        if (data === true) return uncaughtFrozenStore(state).has(key);
		        return data && hasOwn(data, state.id);
		      }
		    });

		    defineBuiltIns(Prototype, IS_MAP ? {
		      // `WeakMap.prototype.get(key)` method
		      // https://tc39.es/ecma262/#sec-weakmap.prototype.get
		      get: function get(key) {
		        var state = getInternalState(this);
		        if (isObject(key)) {
		          var data = getWeakData(key);
		          if (data === true) return uncaughtFrozenStore(state).get(key);
		          if (data) return data[state.id];
		        }
		      },
		      // `WeakMap.prototype.set(key, value)` method
		      // https://tc39.es/ecma262/#sec-weakmap.prototype.set
		      set: function set(key, value) {
		        return define(this, key, value);
		      }
		    } : {
		      // `WeakSet.prototype.add(value)` method
		      // https://tc39.es/ecma262/#sec-weakset.prototype.add
		      add: function add(value) {
		        return define(this, value, true);
		      }
		    });

		    return Constructor;
		  }
		};
		return collectionWeak;
	}

	var hasRequiredEs_weakMap_constructor;

	function requireEs_weakMap_constructor () {
		if (hasRequiredEs_weakMap_constructor) return es_weakMap_constructor;
		hasRequiredEs_weakMap_constructor = 1;
		var FREEZING = requireFreezing();
		var globalThis = requireGlobalThis();
		var uncurryThis = requireFunctionUncurryThis();
		var defineBuiltIns = requireDefineBuiltIns();
		var InternalMetadataModule = requireInternalMetadata();
		var collection = requireCollection();
		var collectionWeak = requireCollectionWeak();
		var isObject = requireIsObject();
		var enforceInternalState = requireInternalState().enforce;
		var fails = requireFails();
		var NATIVE_WEAK_MAP = requireWeakMapBasicDetection();

		var $Object = Object;
		// eslint-disable-next-line es/no-array-isarray -- safe
		var isArray = Array.isArray;
		// eslint-disable-next-line es/no-object-isextensible -- safe
		var isExtensible = $Object.isExtensible;
		// eslint-disable-next-line es/no-object-isfrozen -- safe
		var isFrozen = $Object.isFrozen;
		// eslint-disable-next-line es/no-object-issealed -- safe
		var isSealed = $Object.isSealed;
		// eslint-disable-next-line es/no-object-freeze -- safe
		var freeze = $Object.freeze;
		// eslint-disable-next-line es/no-object-seal -- safe
		var seal = $Object.seal;

		var IS_IE11 = !globalThis.ActiveXObject && 'ActiveXObject' in globalThis;
		var InternalWeakMap;

		var wrapper = function (init) {
		  return function WeakMap() {
		    return init(this, arguments.length ? arguments[0] : undefined);
		  };
		};

		// `WeakMap` constructor
		// https://tc39.es/ecma262/#sec-weakmap-constructor
		var $WeakMap = collection('WeakMap', wrapper, collectionWeak);
		var WeakMapPrototype = $WeakMap.prototype;
		var nativeSet = uncurryThis(WeakMapPrototype.set);

		// Chakra Edge bug: adding frozen arrays to WeakMap unfreeze them
		var hasMSEdgeFreezingBug = function () {
		  return FREEZING && fails(function () {
		    var frozenArray = freeze([]);
		    nativeSet(new $WeakMap(), frozenArray, 1);
		    return !isFrozen(frozenArray);
		  });
		};

		// IE11 WeakMap frozen keys fix
		// We can't use feature detection because it crash some old IE builds
		// https://github.com/zloirock/core-js/issues/485
		if (NATIVE_WEAK_MAP) if (IS_IE11) {
		  InternalWeakMap = collectionWeak.getConstructor(wrapper, 'WeakMap', true);
		  InternalMetadataModule.enable();
		  var nativeDelete = uncurryThis(WeakMapPrototype['delete']);
		  var nativeHas = uncurryThis(WeakMapPrototype.has);
		  var nativeGet = uncurryThis(WeakMapPrototype.get);
		  defineBuiltIns(WeakMapPrototype, {
		    'delete': function (key) {
		      if (isObject(key) && !isExtensible(key)) {
		        var state = enforceInternalState(this);
		        if (!state.frozen) state.frozen = new InternalWeakMap();
		        return nativeDelete(this, key) || state.frozen['delete'](key);
		      } return nativeDelete(this, key);
		    },
		    has: function has(key) {
		      if (isObject(key) && !isExtensible(key)) {
		        var state = enforceInternalState(this);
		        if (!state.frozen) state.frozen = new InternalWeakMap();
		        return nativeHas(this, key) || state.frozen.has(key);
		      } return nativeHas(this, key);
		    },
		    get: function get(key) {
		      if (isObject(key) && !isExtensible(key)) {
		        var state = enforceInternalState(this);
		        if (!state.frozen) state.frozen = new InternalWeakMap();
		        return nativeHas(this, key) ? nativeGet(this, key) : state.frozen.get(key);
		      } return nativeGet(this, key);
		    },
		    set: function set(key, value) {
		      if (isObject(key) && !isExtensible(key)) {
		        var state = enforceInternalState(this);
		        if (!state.frozen) state.frozen = new InternalWeakMap();
		        nativeHas(this, key) ? nativeSet(this, key, value) : state.frozen.set(key, value);
		      } else nativeSet(this, key, value);
		      return this;
		    }
		  });
		// Chakra Edge frozen keys fix
		} else if (hasMSEdgeFreezingBug()) {
		  defineBuiltIns(WeakMapPrototype, {
		    set: function set(key, value) {
		      var arrayIntegrityLevel;
		      if (isArray(key)) {
		        if (isFrozen(key)) arrayIntegrityLevel = freeze;
		        else if (isSealed(key)) arrayIntegrityLevel = seal;
		      }
		      nativeSet(this, key, value);
		      if (arrayIntegrityLevel) arrayIntegrityLevel(key);
		      return this;
		    }
		  });
		}
		return es_weakMap_constructor;
	}

	var hasRequiredEs_weakMap;

	function requireEs_weakMap () {
		if (hasRequiredEs_weakMap) return es_weakMap;
		hasRequiredEs_weakMap = 1;
		// TODO: Remove this module from `core-js@4` since it's replaced to module below
		requireEs_weakMap_constructor();
		return es_weakMap;
	}

	requireEs_weakMap();

	var esnext_iterator_constructor = {};

	var es_iterator_constructor = {};

	var correctPrototypeGetter;
	var hasRequiredCorrectPrototypeGetter;

	function requireCorrectPrototypeGetter () {
		if (hasRequiredCorrectPrototypeGetter) return correctPrototypeGetter;
		hasRequiredCorrectPrototypeGetter = 1;
		var fails = requireFails();

		correctPrototypeGetter = !fails(function () {
		  function F() { /* empty */ }
		  F.prototype.constructor = null;
		  // eslint-disable-next-line es/no-object-getprototypeof -- required for testing
		  return Object.getPrototypeOf(new F()) !== F.prototype;
		});
		return correctPrototypeGetter;
	}

	var objectGetPrototypeOf;
	var hasRequiredObjectGetPrototypeOf;

	function requireObjectGetPrototypeOf () {
		if (hasRequiredObjectGetPrototypeOf) return objectGetPrototypeOf;
		hasRequiredObjectGetPrototypeOf = 1;
		var hasOwn = requireHasOwnProperty();
		var isCallable = requireIsCallable();
		var toObject = requireToObject();
		var sharedKey = requireSharedKey();
		var CORRECT_PROTOTYPE_GETTER = requireCorrectPrototypeGetter();

		var IE_PROTO = sharedKey('IE_PROTO');
		var $Object = Object;
		var ObjectPrototype = $Object.prototype;

		// `Object.getPrototypeOf` method
		// https://tc39.es/ecma262/#sec-object.getprototypeof
		// eslint-disable-next-line es/no-object-getprototypeof -- safe
		objectGetPrototypeOf = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function (O) {
		  var object = toObject(O);
		  if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
		  var constructor = object.constructor;
		  if (isCallable(constructor) && object instanceof constructor) {
		    return constructor.prototype;
		  } return object instanceof $Object ? ObjectPrototype : null;
		};
		return objectGetPrototypeOf;
	}

	var defineBuiltInAccessor;
	var hasRequiredDefineBuiltInAccessor;

	function requireDefineBuiltInAccessor () {
		if (hasRequiredDefineBuiltInAccessor) return defineBuiltInAccessor;
		hasRequiredDefineBuiltInAccessor = 1;
		var makeBuiltIn = requireMakeBuiltIn();
		var defineProperty = requireObjectDefineProperty();

		defineBuiltInAccessor = function (target, name, descriptor) {
		  if (descriptor.get) makeBuiltIn(descriptor.get, name, { getter: true });
		  if (descriptor.set) makeBuiltIn(descriptor.set, name, { setter: true });
		  return defineProperty.f(target, name, descriptor);
		};
		return defineBuiltInAccessor;
	}

	var createProperty;
	var hasRequiredCreateProperty;

	function requireCreateProperty () {
		if (hasRequiredCreateProperty) return createProperty;
		hasRequiredCreateProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var definePropertyModule = requireObjectDefineProperty();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();

		createProperty = function (object, key, value) {
		  if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));
		  else object[key] = value;
		};
		return createProperty;
	}

	var iteratorsCore;
	var hasRequiredIteratorsCore;

	function requireIteratorsCore () {
		if (hasRequiredIteratorsCore) return iteratorsCore;
		hasRequiredIteratorsCore = 1;
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var create = requireObjectCreate();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var defineBuiltIn = requireDefineBuiltIn();
		var wellKnownSymbol = requireWellKnownSymbol();
		var IS_PURE = requireIsPure();

		var ITERATOR = wellKnownSymbol('iterator');
		var BUGGY_SAFARI_ITERATORS = false;

		// `%IteratorPrototype%` object
		// https://tc39.es/ecma262/#sec-%iteratorprototype%-object
		var IteratorPrototype, PrototypeOfArrayIteratorPrototype, arrayIterator;

		/* eslint-disable es/no-array-prototype-keys -- safe */
		if ([].keys) {
		  arrayIterator = [].keys();
		  // Safari 8 has buggy iterators w/o `next`
		  if (!('next' in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
		  else {
		    PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
		    if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
		  }
		}

		var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function () {
		  var test = {};
		  // FF44- legacy iterators case
		  return IteratorPrototype[ITERATOR].call(test) !== test;
		});

		if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};
		else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);

		// `%IteratorPrototype%[@@iterator]()` method
		// https://tc39.es/ecma262/#sec-%iteratorprototype%-@@iterator
		if (!isCallable(IteratorPrototype[ITERATOR])) {
		  defineBuiltIn(IteratorPrototype, ITERATOR, function () {
		    return this;
		  });
		}

		iteratorsCore = {
		  IteratorPrototype: IteratorPrototype,
		  BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
		};
		return iteratorsCore;
	}

	var hasRequiredEs_iterator_constructor;

	function requireEs_iterator_constructor () {
		if (hasRequiredEs_iterator_constructor) return es_iterator_constructor;
		hasRequiredEs_iterator_constructor = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var anInstance = requireAnInstance();
		var anObject = requireAnObject();
		var isCallable = requireIsCallable();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var createProperty = requireCreateProperty();
		var fails = requireFails();
		var hasOwn = requireHasOwnProperty();
		var wellKnownSymbol = requireWellKnownSymbol();
		var IteratorPrototype = requireIteratorsCore().IteratorPrototype;
		var DESCRIPTORS = requireDescriptors();
		var IS_PURE = requireIsPure();

		var CONSTRUCTOR = 'constructor';
		var ITERATOR = 'Iterator';
		var TO_STRING_TAG = wellKnownSymbol('toStringTag');

		var $TypeError = TypeError;
		var NativeIterator = globalThis[ITERATOR];

		// FF56- have non-standard global helper `Iterator`
		var FORCED = IS_PURE
		  || !isCallable(NativeIterator)
		  || NativeIterator.prototype !== IteratorPrototype
		  // FF44- non-standard `Iterator` passes previous tests
		  || !fails(function () { NativeIterator({}); });

		var IteratorConstructor = function Iterator() {
		  anInstance(this, IteratorPrototype);
		  if (getPrototypeOf(this) === IteratorPrototype) throw new $TypeError('Abstract class Iterator not directly constructable');
		};

		var defineIteratorPrototypeAccessor = function (key, value) {
		  if (DESCRIPTORS) {
		    defineBuiltInAccessor(IteratorPrototype, key, {
		      configurable: true,
		      get: function () {
		        return value;
		      },
		      set: function (replacement) {
		        anObject(this);
		        if (this === IteratorPrototype) throw new $TypeError("You can't redefine this property");
		        if (hasOwn(this, key)) this[key] = replacement;
		        else createProperty(this, key, replacement);
		      }
		    });
		  } else IteratorPrototype[key] = value;
		};

		if (!hasOwn(IteratorPrototype, TO_STRING_TAG)) defineIteratorPrototypeAccessor(TO_STRING_TAG, ITERATOR);

		if (FORCED || !hasOwn(IteratorPrototype, CONSTRUCTOR) || IteratorPrototype[CONSTRUCTOR] === Object) {
		  defineIteratorPrototypeAccessor(CONSTRUCTOR, IteratorConstructor);
		}

		IteratorConstructor.prototype = IteratorPrototype;

		// `Iterator` constructor
		// https://tc39.es/ecma262/#sec-iterator
		$({ global: true, constructor: true, forced: FORCED }, {
		  Iterator: IteratorConstructor
		});
		return es_iterator_constructor;
	}

	var hasRequiredEsnext_iterator_constructor;

	function requireEsnext_iterator_constructor () {
		if (hasRequiredEsnext_iterator_constructor) return esnext_iterator_constructor;
		hasRequiredEsnext_iterator_constructor = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_constructor();
		return esnext_iterator_constructor;
	}

	requireEsnext_iterator_constructor();

	var esnext_iterator_forEach = {};

	var es_iterator_forEach = {};

	var getIteratorDirect;
	var hasRequiredGetIteratorDirect;

	function requireGetIteratorDirect () {
		if (hasRequiredGetIteratorDirect) return getIteratorDirect;
		hasRequiredGetIteratorDirect = 1;
		// `GetIteratorDirect(obj)` abstract operation
		// https://tc39.es/proposal-iterator-helpers/#sec-getiteratordirect
		getIteratorDirect = function (obj) {
		  return {
		    iterator: obj,
		    next: obj.next,
		    done: false
		  };
		};
		return getIteratorDirect;
	}

	var iteratorHelperWithoutClosingOnEarlyError;
	var hasRequiredIteratorHelperWithoutClosingOnEarlyError;

	function requireIteratorHelperWithoutClosingOnEarlyError () {
		if (hasRequiredIteratorHelperWithoutClosingOnEarlyError) return iteratorHelperWithoutClosingOnEarlyError;
		hasRequiredIteratorHelperWithoutClosingOnEarlyError = 1;
		var globalThis = requireGlobalThis();

		// https://github.com/tc39/ecma262/pull/3467
		iteratorHelperWithoutClosingOnEarlyError = function (METHOD_NAME, ExpectedError) {
		  var Iterator = globalThis.Iterator;
		  var IteratorPrototype = Iterator && Iterator.prototype;
		  var method = IteratorPrototype && IteratorPrototype[METHOD_NAME];

		  var CLOSED = false;

		  if (method) try {
		    method.call({
		      next: function () { return { done: true }; },
		      'return': function () { CLOSED = true; }
		    }, -1);
		  } catch (error) {
		    // https://bugs.webkit.org/show_bug.cgi?id=291195
		    if (!(error instanceof ExpectedError)) CLOSED = false;
		  }

		  if (!CLOSED) return method;
		};
		return iteratorHelperWithoutClosingOnEarlyError;
	}

	var hasRequiredEs_iterator_forEach;

	function requireEs_iterator_forEach () {
		if (hasRequiredEs_iterator_forEach) return es_iterator_forEach;
		hasRequiredEs_iterator_forEach = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var iterate = requireIterate();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();

		var forEachWithoutClosingOnEarlyError = iteratorHelperWithoutClosingOnEarlyError('forEach', TypeError);

		// `Iterator.prototype.forEach` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.foreach
		$({ target: 'Iterator', proto: true, real: true, forced: forEachWithoutClosingOnEarlyError }, {
		  forEach: function forEach(fn) {
		    anObject(this);
		    try {
		      aCallable(fn);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (forEachWithoutClosingOnEarlyError) return call(forEachWithoutClosingOnEarlyError, this, fn);

		    var record = getIteratorDirect(this);
		    var counter = 0;
		    iterate(record, function (value) {
		      fn(value, counter++);
		    }, { IS_RECORD: true });
		  }
		});
		return es_iterator_forEach;
	}

	var hasRequiredEsnext_iterator_forEach;

	function requireEsnext_iterator_forEach () {
		if (hasRequiredEsnext_iterator_forEach) return esnext_iterator_forEach;
		hasRequiredEsnext_iterator_forEach = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_forEach();
		return esnext_iterator_forEach;
	}

	requireEsnext_iterator_forEach();

	var esnext_weakMap_deleteAll = {};

	var weakMapHelpers;
	var hasRequiredWeakMapHelpers;

	function requireWeakMapHelpers () {
		if (hasRequiredWeakMapHelpers) return weakMapHelpers;
		hasRequiredWeakMapHelpers = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// eslint-disable-next-line es/no-weak-map -- safe
		var WeakMapPrototype = WeakMap.prototype;

		weakMapHelpers = {
		  // eslint-disable-next-line es/no-weak-map -- safe
		  WeakMap: WeakMap,
		  set: uncurryThis(WeakMapPrototype.set),
		  get: uncurryThis(WeakMapPrototype.get),
		  has: uncurryThis(WeakMapPrototype.has),
		  remove: uncurryThis(WeakMapPrototype['delete'])
		};
		return weakMapHelpers;
	}

	var aWeakMap;
	var hasRequiredAWeakMap;

	function requireAWeakMap () {
		if (hasRequiredAWeakMap) return aWeakMap;
		hasRequiredAWeakMap = 1;
		var has = requireWeakMapHelpers().has;

		// Perform ? RequireInternalSlot(M, [[WeakMapData]])
		aWeakMap = function (it) {
		  has(it);
		  return it;
		};
		return aWeakMap;
	}

	var hasRequiredEsnext_weakMap_deleteAll;

	function requireEsnext_weakMap_deleteAll () {
		if (hasRequiredEsnext_weakMap_deleteAll) return esnext_weakMap_deleteAll;
		hasRequiredEsnext_weakMap_deleteAll = 1;
		var $ = require_export();
		var aWeakMap = requireAWeakMap();
		var remove = requireWeakMapHelpers().remove;

		// `WeakMap.prototype.deleteAll` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'WeakMap', proto: true, real: true, forced: true }, {
		  deleteAll: function deleteAll(/* ...elements */) {
		    var collection = aWeakMap(this);
		    var allDeleted = true;
		    var wasDeleted;
		    for (var k = 0, len = arguments.length; k < len; k++) {
		      wasDeleted = remove(collection, arguments[k]);
		      allDeleted = allDeleted && wasDeleted;
		    } return !!allDeleted;
		  }
		});
		return esnext_weakMap_deleteAll;
	}

	requireEsnext_weakMap_deleteAll();

	var esnext_weakMap_emplace = {};

	var hasRequiredEsnext_weakMap_emplace;

	function requireEsnext_weakMap_emplace () {
		if (hasRequiredEsnext_weakMap_emplace) return esnext_weakMap_emplace;
		hasRequiredEsnext_weakMap_emplace = 1;
		var $ = require_export();
		var aWeakMap = requireAWeakMap();
		var WeakMapHelpers = requireWeakMapHelpers();

		var get = WeakMapHelpers.get;
		var has = WeakMapHelpers.has;
		var set = WeakMapHelpers.set;

		// `WeakMap.prototype.emplace` method
		// https://github.com/tc39/proposal-upsert
		$({ target: 'WeakMap', proto: true, real: true, forced: true }, {
		  emplace: function emplace(key, handler) {
		    var map = aWeakMap(this);
		    var value, inserted;
		    if (has(map, key)) {
		      value = get(map, key);
		      if ('update' in handler) {
		        value = handler.update(value, key, map);
		        set(map, key, value);
		      } return value;
		    }
		    inserted = handler.insert(key, map);
		    set(map, key, inserted);
		    return inserted;
		  }
		});
		return esnext_weakMap_emplace;
	}

	requireEsnext_weakMap_emplace();

	var web_domCollections_iterator = {};

	var domIterables;
	var hasRequiredDomIterables;

	function requireDomIterables () {
		if (hasRequiredDomIterables) return domIterables;
		hasRequiredDomIterables = 1;
		// iterable DOM collections
		// flag - `iterable` interface - 'entries', 'keys', 'values', 'forEach' methods
		domIterables = {
		  CSSRuleList: 0,
		  CSSStyleDeclaration: 0,
		  CSSValueList: 0,
		  ClientRectList: 0,
		  DOMRectList: 0,
		  DOMStringList: 0,
		  DOMTokenList: 1,
		  DataTransferItemList: 0,
		  FileList: 0,
		  HTMLAllCollection: 0,
		  HTMLCollection: 0,
		  HTMLFormElement: 0,
		  HTMLSelectElement: 0,
		  MediaList: 0,
		  MimeTypeArray: 0,
		  NamedNodeMap: 0,
		  NodeList: 1,
		  PaintRequestList: 0,
		  Plugin: 0,
		  PluginArray: 0,
		  SVGLengthList: 0,
		  SVGNumberList: 0,
		  SVGPathSegList: 0,
		  SVGPointList: 0,
		  SVGStringList: 0,
		  SVGTransformList: 0,
		  SourceBufferList: 0,
		  StyleSheetList: 0,
		  TextTrackCueList: 0,
		  TextTrackList: 0,
		  TouchList: 0
		};
		return domIterables;
	}

	var domTokenListPrototype;
	var hasRequiredDomTokenListPrototype;

	function requireDomTokenListPrototype () {
		if (hasRequiredDomTokenListPrototype) return domTokenListPrototype;
		hasRequiredDomTokenListPrototype = 1;
		// in old WebKit versions, `element.classList` is not an instance of global `DOMTokenList`
		var documentCreateElement = requireDocumentCreateElement();

		var classList = documentCreateElement('span').classList;
		var DOMTokenListPrototype = classList && classList.constructor && classList.constructor.prototype;

		domTokenListPrototype = DOMTokenListPrototype === Object.prototype ? undefined : DOMTokenListPrototype;
		return domTokenListPrototype;
	}

	var addToUnscopables;
	var hasRequiredAddToUnscopables;

	function requireAddToUnscopables () {
		if (hasRequiredAddToUnscopables) return addToUnscopables;
		hasRequiredAddToUnscopables = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var create = requireObjectCreate();
		var defineProperty = requireObjectDefineProperty().f;

		var UNSCOPABLES = wellKnownSymbol('unscopables');
		var ArrayPrototype = Array.prototype;

		// Array.prototype[@@unscopables]
		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		if (ArrayPrototype[UNSCOPABLES] === undefined) {
		  defineProperty(ArrayPrototype, UNSCOPABLES, {
		    configurable: true,
		    value: create(null)
		  });
		}

		// add a key to Array.prototype[@@unscopables]
		addToUnscopables = function (key) {
		  ArrayPrototype[UNSCOPABLES][key] = true;
		};
		return addToUnscopables;
	}

	var iteratorCreateConstructor;
	var hasRequiredIteratorCreateConstructor;

	function requireIteratorCreateConstructor () {
		if (hasRequiredIteratorCreateConstructor) return iteratorCreateConstructor;
		hasRequiredIteratorCreateConstructor = 1;
		var IteratorPrototype = requireIteratorsCore().IteratorPrototype;
		var create = requireObjectCreate();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var setToStringTag = requireSetToStringTag();
		var Iterators = requireIterators();

		var returnThis = function () { return this; };

		iteratorCreateConstructor = function (IteratorConstructor, NAME, next, ENUMERABLE_NEXT) {
		  var TO_STRING_TAG = NAME + ' Iterator';
		  IteratorConstructor.prototype = create(IteratorPrototype, { next: createPropertyDescriptor(+!ENUMERABLE_NEXT, next) });
		  setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
		  Iterators[TO_STRING_TAG] = returnThis;
		  return IteratorConstructor;
		};
		return iteratorCreateConstructor;
	}

	var iteratorDefine;
	var hasRequiredIteratorDefine;

	function requireIteratorDefine () {
		if (hasRequiredIteratorDefine) return iteratorDefine;
		hasRequiredIteratorDefine = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var IS_PURE = requireIsPure();
		var FunctionName = requireFunctionName();
		var isCallable = requireIsCallable();
		var createIteratorConstructor = requireIteratorCreateConstructor();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var setPrototypeOf = requireObjectSetPrototypeOf();
		var setToStringTag = requireSetToStringTag();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var defineBuiltIn = requireDefineBuiltIn();
		var wellKnownSymbol = requireWellKnownSymbol();
		var Iterators = requireIterators();
		var IteratorsCore = requireIteratorsCore();

		var PROPER_FUNCTION_NAME = FunctionName.PROPER;
		var CONFIGURABLE_FUNCTION_NAME = FunctionName.CONFIGURABLE;
		var IteratorPrototype = IteratorsCore.IteratorPrototype;
		var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
		var ITERATOR = wellKnownSymbol('iterator');
		var KEYS = 'keys';
		var VALUES = 'values';
		var ENTRIES = 'entries';

		var returnThis = function () { return this; };

		iteratorDefine = function (Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
		  createIteratorConstructor(IteratorConstructor, NAME, next);

		  var getIterationMethod = function (KIND) {
		    if (KIND === DEFAULT && defaultIterator) return defaultIterator;
		    if (!BUGGY_SAFARI_ITERATORS && KIND && KIND in IterablePrototype) return IterablePrototype[KIND];

		    switch (KIND) {
		      case KEYS: return function keys() { return new IteratorConstructor(this, KIND); };
		      case VALUES: return function values() { return new IteratorConstructor(this, KIND); };
		      case ENTRIES: return function entries() { return new IteratorConstructor(this, KIND); };
		    }

		    return function () { return new IteratorConstructor(this); };
		  };

		  var TO_STRING_TAG = NAME + ' Iterator';
		  var INCORRECT_VALUES_NAME = false;
		  var IterablePrototype = Iterable.prototype;
		  var nativeIterator = IterablePrototype[ITERATOR]
		    || IterablePrototype['@@iterator']
		    || DEFAULT && IterablePrototype[DEFAULT];
		  var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
		  var anyNativeIterator = NAME === 'Array' ? IterablePrototype.entries || nativeIterator : nativeIterator;
		  var CurrentIteratorPrototype, methods, KEY;

		  // fix native
		  if (anyNativeIterator) {
		    CurrentIteratorPrototype = getPrototypeOf(anyNativeIterator.call(new Iterable()));
		    if (CurrentIteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
		      if (!IS_PURE && getPrototypeOf(CurrentIteratorPrototype) !== IteratorPrototype) {
		        if (setPrototypeOf) {
		          setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
		        } else if (!isCallable(CurrentIteratorPrototype[ITERATOR])) {
		          defineBuiltIn(CurrentIteratorPrototype, ITERATOR, returnThis);
		        }
		      }
		      // Set @@toStringTag to native iterators
		      setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
		      if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
		    }
		  }

		  // fix Array.prototype.{ values, @@iterator }.name in V8 / FF
		  if (PROPER_FUNCTION_NAME && DEFAULT === VALUES && nativeIterator && nativeIterator.name !== VALUES) {
		    if (!IS_PURE && CONFIGURABLE_FUNCTION_NAME) {
		      createNonEnumerableProperty(IterablePrototype, 'name', VALUES);
		    } else {
		      INCORRECT_VALUES_NAME = true;
		      defaultIterator = function values() { return call(nativeIterator, this); };
		    }
		  }

		  // export additional methods
		  if (DEFAULT) {
		    methods = {
		      values: getIterationMethod(VALUES),
		      keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
		      entries: getIterationMethod(ENTRIES)
		    };
		    if (FORCED) for (KEY in methods) {
		      if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
		        defineBuiltIn(IterablePrototype, KEY, methods[KEY]);
		      }
		    } else $({ target: NAME, proto: true, forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME }, methods);
		  }

		  // define iterator
		  if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
		    defineBuiltIn(IterablePrototype, ITERATOR, defaultIterator, { name: DEFAULT });
		  }
		  Iterators[NAME] = defaultIterator;

		  return methods;
		};
		return iteratorDefine;
	}

	var createIterResultObject;
	var hasRequiredCreateIterResultObject;

	function requireCreateIterResultObject () {
		if (hasRequiredCreateIterResultObject) return createIterResultObject;
		hasRequiredCreateIterResultObject = 1;
		// `CreateIterResultObject` abstract operation
		// https://tc39.es/ecma262/#sec-createiterresultobject
		createIterResultObject = function (value, done) {
		  return { value: value, done: done };
		};
		return createIterResultObject;
	}

	var es_array_iterator;
	var hasRequiredEs_array_iterator;

	function requireEs_array_iterator () {
		if (hasRequiredEs_array_iterator) return es_array_iterator;
		hasRequiredEs_array_iterator = 1;
		var toIndexedObject = requireToIndexedObject();
		var addToUnscopables = requireAddToUnscopables();
		var Iterators = requireIterators();
		var InternalStateModule = requireInternalState();
		var defineProperty = requireObjectDefineProperty().f;
		var defineIterator = requireIteratorDefine();
		var createIterResultObject = requireCreateIterResultObject();
		var IS_PURE = requireIsPure();
		var DESCRIPTORS = requireDescriptors();

		var ARRAY_ITERATOR = 'Array Iterator';
		var setInternalState = InternalStateModule.set;
		var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);

		// `Array.prototype.entries` method
		// https://tc39.es/ecma262/#sec-array.prototype.entries
		// `Array.prototype.keys` method
		// https://tc39.es/ecma262/#sec-array.prototype.keys
		// `Array.prototype.values` method
		// https://tc39.es/ecma262/#sec-array.prototype.values
		// `Array.prototype[@@iterator]` method
		// https://tc39.es/ecma262/#sec-array.prototype-@@iterator
		// `CreateArrayIterator` internal method
		// https://tc39.es/ecma262/#sec-createarrayiterator
		es_array_iterator = defineIterator(Array, 'Array', function (iterated, kind) {
		  setInternalState(this, {
		    type: ARRAY_ITERATOR,
		    target: toIndexedObject(iterated), // target
		    index: 0,                          // next index
		    kind: kind                         // kind
		  });
		// `%ArrayIteratorPrototype%.next` method
		// https://tc39.es/ecma262/#sec-%arrayiteratorprototype%.next
		}, function () {
		  var state = getInternalState(this);
		  var target = state.target;
		  var index = state.index++;
		  if (!target || index >= target.length) {
		    state.target = null;
		    return createIterResultObject(undefined, true);
		  }
		  switch (state.kind) {
		    case 'keys': return createIterResultObject(index, false);
		    case 'values': return createIterResultObject(target[index], false);
		  } return createIterResultObject([index, target[index]], false);
		}, 'values');

		// argumentsList[@@iterator] is %ArrayProto_values%
		// https://tc39.es/ecma262/#sec-createunmappedargumentsobject
		// https://tc39.es/ecma262/#sec-createmappedargumentsobject
		var values = Iterators.Arguments = Iterators.Array;

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables('keys');
		addToUnscopables('values');
		addToUnscopables('entries');

		// V8 ~ Chrome 45- bug
		if (!IS_PURE && DESCRIPTORS && values.name !== 'values') try {
		  defineProperty(values, 'name', { value: 'values' });
		} catch (error) { /* empty */ }
		return es_array_iterator;
	}

	var hasRequiredWeb_domCollections_iterator;

	function requireWeb_domCollections_iterator () {
		if (hasRequiredWeb_domCollections_iterator) return web_domCollections_iterator;
		hasRequiredWeb_domCollections_iterator = 1;
		var globalThis = requireGlobalThis();
		var DOMIterables = requireDomIterables();
		var DOMTokenListPrototype = requireDomTokenListPrototype();
		var ArrayIteratorMethods = requireEs_array_iterator();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var setToStringTag = requireSetToStringTag();
		var wellKnownSymbol = requireWellKnownSymbol();

		var ITERATOR = wellKnownSymbol('iterator');
		var ArrayValues = ArrayIteratorMethods.values;

		var handlePrototype = function (CollectionPrototype, COLLECTION_NAME) {
		  if (CollectionPrototype) {
		    // some Chrome versions have non-configurable methods on DOMTokenList
		    if (CollectionPrototype[ITERATOR] !== ArrayValues) try {
		      createNonEnumerableProperty(CollectionPrototype, ITERATOR, ArrayValues);
		    } catch (error) {
		      CollectionPrototype[ITERATOR] = ArrayValues;
		    }
		    setToStringTag(CollectionPrototype, COLLECTION_NAME, true);
		    if (DOMIterables[COLLECTION_NAME]) for (var METHOD_NAME in ArrayIteratorMethods) {
		      // some Chrome versions have non-configurable methods on DOMTokenList
		      if (CollectionPrototype[METHOD_NAME] !== ArrayIteratorMethods[METHOD_NAME]) try {
		        createNonEnumerableProperty(CollectionPrototype, METHOD_NAME, ArrayIteratorMethods[METHOD_NAME]);
		      } catch (error) {
		        CollectionPrototype[METHOD_NAME] = ArrayIteratorMethods[METHOD_NAME];
		      }
		    }
		  }
		};

		for (var COLLECTION_NAME in DOMIterables) {
		  handlePrototype(globalThis[COLLECTION_NAME] && globalThis[COLLECTION_NAME].prototype, COLLECTION_NAME);
		}

		handlePrototype(DOMTokenListPrototype, 'DOMTokenList');
		return web_domCollections_iterator;
	}

	requireWeb_domCollections_iterator();

	var web_url = {};

	var web_url_constructor = {};

	var es_string_iterator = {};

	var hasRequiredEs_string_iterator;

	function requireEs_string_iterator () {
		if (hasRequiredEs_string_iterator) return es_string_iterator;
		hasRequiredEs_string_iterator = 1;
		var charAt = requireStringMultibyte().charAt;
		var toString = requireToString();
		var InternalStateModule = requireInternalState();
		var defineIterator = requireIteratorDefine();
		var createIterResultObject = requireCreateIterResultObject();

		var STRING_ITERATOR = 'String Iterator';
		var setInternalState = InternalStateModule.set;
		var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);

		// `String.prototype[@@iterator]` method
		// https://tc39.es/ecma262/#sec-string.prototype-@@iterator
		defineIterator(String, 'String', function (iterated) {
		  setInternalState(this, {
		    type: STRING_ITERATOR,
		    string: toString(iterated),
		    index: 0
		  });
		// `%StringIteratorPrototype%.next` method
		// https://tc39.es/ecma262/#sec-%stringiteratorprototype%.next
		}, function next() {
		  var state = getInternalState(this);
		  var string = state.string;
		  var index = state.index;
		  var point;
		  if (index >= string.length) return createIterResultObject(undefined, true);
		  point = charAt(string, index);
		  state.index += point.length;
		  return createIterResultObject(point, false);
		});
		return es_string_iterator;
	}

	var urlConstructorDetection;
	var hasRequiredUrlConstructorDetection;

	function requireUrlConstructorDetection () {
		if (hasRequiredUrlConstructorDetection) return urlConstructorDetection;
		hasRequiredUrlConstructorDetection = 1;
		var fails = requireFails();
		var wellKnownSymbol = requireWellKnownSymbol();
		var DESCRIPTORS = requireDescriptors();
		var IS_PURE = requireIsPure();

		var ITERATOR = wellKnownSymbol('iterator');

		urlConstructorDetection = !fails(function () {
		  // eslint-disable-next-line unicorn/relative-url-style -- required for testing
		  var url = new URL('b?a=1&b=2&c=3', 'https://a');
		  var params = url.searchParams;
		  var params2 = new URLSearchParams('a=1&a=2&b=3');
		  var result = '';
		  url.pathname = 'c%20d';
		  params.forEach(function (value, key) {
		    params['delete']('b');
		    result += key + value;
		  });
		  params2['delete']('a', 2);
		  // `undefined` case is a Chromium 117 bug
		  // https://bugs.chromium.org/p/v8/issues/detail?id=14222
		  params2['delete']('b', undefined);
		  return (IS_PURE && (!url.toJSON || !params2.has('a', 1) || params2.has('a', 2) || !params2.has('a', undefined) || params2.has('b')))
		    || (!params.size && (IS_PURE || !DESCRIPTORS))
		    || !params.sort
		    || url.href !== 'https://a/c%20d?a=1&c=3'
		    || params.get('c') !== '3'
		    || String(new URLSearchParams('?a=1')) !== 'a=1'
		    || !params[ITERATOR]
		    // throws in Edge
		    || new URL('https://a@b').username !== 'a'
		    || new URLSearchParams(new URLSearchParams('a=b')).get('a') !== 'b'
		    // not punycoded in Edge
		    || new URL('https://тест').host !== 'xn--e1aybc'
		    // not escaped in Chrome 62-
		    || new URL('https://a#б').hash !== '#%D0%B1'
		    // fails in Chrome 66-
		    || result !== 'a1c3'
		    // throws in Safari
		    || new URL('https://x', undefined).host !== 'x';
		});
		return urlConstructorDetection;
	}

	var objectAssign;
	var hasRequiredObjectAssign;

	function requireObjectAssign () {
		if (hasRequiredObjectAssign) return objectAssign;
		hasRequiredObjectAssign = 1;
		var DESCRIPTORS = requireDescriptors();
		var uncurryThis = requireFunctionUncurryThis();
		var call = requireFunctionCall();
		var fails = requireFails();
		var objectKeys = requireObjectKeys();
		var getOwnPropertySymbolsModule = requireObjectGetOwnPropertySymbols();
		var propertyIsEnumerableModule = requireObjectPropertyIsEnumerable();
		var toObject = requireToObject();
		var IndexedObject = requireIndexedObject();

		// eslint-disable-next-line es/no-object-assign -- safe
		var $assign = Object.assign;
		// eslint-disable-next-line es/no-object-defineproperty -- required for testing
		var defineProperty = Object.defineProperty;
		var concat = uncurryThis([].concat);

		// `Object.assign` method
		// https://tc39.es/ecma262/#sec-object.assign
		objectAssign = !$assign || fails(function () {
		  // should have correct order of operations (Edge bug)
		  if (DESCRIPTORS && $assign({ b: 1 }, $assign(defineProperty({}, 'a', {
		    enumerable: true,
		    get: function () {
		      defineProperty(this, 'b', {
		        value: 3,
		        enumerable: false
		      });
		    }
		  }), { b: 2 })).b !== 1) return true;
		  // should work with symbols and should have deterministic property order (V8 bug)
		  var A = {};
		  var B = {};
		  // eslint-disable-next-line es/no-symbol -- safe
		  var symbol = Symbol('assign detection');
		  var alphabet = 'abcdefghijklmnopqrst';
		  A[symbol] = 7;
		  // eslint-disable-next-line es/no-array-prototype-foreach -- safe
		  alphabet.split('').forEach(function (chr) { B[chr] = chr; });
		  return $assign({}, A)[symbol] !== 7 || objectKeys($assign({}, B)).join('') !== alphabet;
		}) ? function assign(target, source) { // eslint-disable-line no-unused-vars -- required for `.length`
		  var T = toObject(target);
		  var argumentsLength = arguments.length;
		  var index = 1;
		  var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
		  var propertyIsEnumerable = propertyIsEnumerableModule.f;
		  while (argumentsLength > index) {
		    var S = IndexedObject(arguments[index++]);
		    var keys = getOwnPropertySymbols ? concat(objectKeys(S), getOwnPropertySymbols(S)) : objectKeys(S);
		    var length = keys.length;
		    var j = 0;
		    var key;
		    while (length > j) {
		      key = keys[j++];
		      if (!DESCRIPTORS || call(propertyIsEnumerable, S, key)) T[key] = S[key];
		    }
		  } return T;
		} : $assign;
		return objectAssign;
	}

	var callWithSafeIterationClosing;
	var hasRequiredCallWithSafeIterationClosing;

	function requireCallWithSafeIterationClosing () {
		if (hasRequiredCallWithSafeIterationClosing) return callWithSafeIterationClosing;
		hasRequiredCallWithSafeIterationClosing = 1;
		var anObject = requireAnObject();
		var iteratorClose = requireIteratorClose();

		// call something on iterator step with safe closing on error
		callWithSafeIterationClosing = function (iterator, fn, value, ENTRIES) {
		  try {
		    return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
		  } catch (error) {
		    iteratorClose(iterator, 'throw', error);
		  }
		};
		return callWithSafeIterationClosing;
	}

	var arrayFrom;
	var hasRequiredArrayFrom;

	function requireArrayFrom () {
		if (hasRequiredArrayFrom) return arrayFrom;
		hasRequiredArrayFrom = 1;
		var bind = requireFunctionBindContext();
		var call = requireFunctionCall();
		var toObject = requireToObject();
		var callWithSafeIterationClosing = requireCallWithSafeIterationClosing();
		var isArrayIteratorMethod = requireIsArrayIteratorMethod();
		var isConstructor = requireIsConstructor();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var createProperty = requireCreateProperty();
		var getIterator = requireGetIterator();
		var getIteratorMethod = requireGetIteratorMethod();

		var $Array = Array;

		// `Array.from` method implementation
		// https://tc39.es/ecma262/#sec-array.from
		arrayFrom = function from(arrayLike /* , mapfn = undefined, thisArg = undefined */) {
		  var O = toObject(arrayLike);
		  var IS_CONSTRUCTOR = isConstructor(this);
		  var argumentsLength = arguments.length;
		  var mapfn = argumentsLength > 1 ? arguments[1] : undefined;
		  var mapping = mapfn !== undefined;
		  if (mapping) mapfn = bind(mapfn, argumentsLength > 2 ? arguments[2] : undefined);
		  var iteratorMethod = getIteratorMethod(O);
		  var index = 0;
		  var length, result, step, iterator, next, value;
		  // if the target is not iterable or it's an array with the default iterator - use a simple case
		  if (iteratorMethod && !(this === $Array && isArrayIteratorMethod(iteratorMethod))) {
		    result = IS_CONSTRUCTOR ? new this() : [];
		    iterator = getIterator(O, iteratorMethod);
		    next = iterator.next;
		    for (;!(step = call(next, iterator)).done; index++) {
		      value = mapping ? callWithSafeIterationClosing(iterator, mapfn, [step.value, index], true) : step.value;
		      createProperty(result, index, value);
		    }
		  } else {
		    length = lengthOfArrayLike(O);
		    result = IS_CONSTRUCTOR ? new this(length) : $Array(length);
		    for (;length > index; index++) {
		      value = mapping ? mapfn(O[index], index) : O[index];
		      createProperty(result, index, value);
		    }
		  }
		  result.length = index;
		  return result;
		};
		return arrayFrom;
	}

	var stringPunycodeToAscii;
	var hasRequiredStringPunycodeToAscii;

	function requireStringPunycodeToAscii () {
		if (hasRequiredStringPunycodeToAscii) return stringPunycodeToAscii;
		hasRequiredStringPunycodeToAscii = 1;
		// based on https://github.com/bestiejs/punycode.js/blob/master/punycode.js
		var uncurryThis = requireFunctionUncurryThis();

		var maxInt = 2147483647; // aka. 0x7FFFFFFF or 2^31-1
		var base = 36;
		var tMin = 1;
		var tMax = 26;
		var skew = 38;
		var damp = 700;
		var initialBias = 72;
		var initialN = 128; // 0x80
		var delimiter = '-'; // '\x2D'
		var regexNonASCII = /[^\0-\u007E]/; // non-ASCII chars
		var regexSeparators = /[.\u3002\uFF0E\uFF61]/g; // RFC 3490 separators
		var OVERFLOW_ERROR = 'Overflow: input needs wider integers to process';
		var baseMinusTMin = base - tMin;

		var $RangeError = RangeError;
		var exec = uncurryThis(regexSeparators.exec);
		var floor = Math.floor;
		var fromCharCode = String.fromCharCode;
		var charCodeAt = uncurryThis(''.charCodeAt);
		var join = uncurryThis([].join);
		var push = uncurryThis([].push);
		var replace = uncurryThis(''.replace);
		var split = uncurryThis(''.split);
		var toLowerCase = uncurryThis(''.toLowerCase);

		/**
		 * Creates an array containing the numeric code points of each Unicode
		 * character in the string. While JavaScript uses UCS-2 internally,
		 * this function will convert a pair of surrogate halves (each of which
		 * UCS-2 exposes as separate characters) into a single code point,
		 * matching UTF-16.
		 */
		var ucs2decode = function (string) {
		  var output = [];
		  var counter = 0;
		  var length = string.length;
		  while (counter < length) {
		    var value = charCodeAt(string, counter++);
		    if (value >= 0xD800 && value <= 0xDBFF && counter < length) {
		      // It's a high surrogate, and there is a next character.
		      var extra = charCodeAt(string, counter++);
		      if ((extra & 0xFC00) === 0xDC00) { // Low surrogate.
		        push(output, ((value & 0x3FF) << 10) + (extra & 0x3FF) + 0x10000);
		      } else {
		        // It's an unmatched surrogate; only append this code unit, in case the
		        // next code unit is the high surrogate of a surrogate pair.
		        push(output, value);
		        counter--;
		      }
		    } else {
		      push(output, value);
		    }
		  }
		  return output;
		};

		/**
		 * Converts a digit/integer into a basic code point.
		 */
		var digitToBasic = function (digit) {
		  //  0..25 map to ASCII a..z or A..Z
		  // 26..35 map to ASCII 0..9
		  return digit + 22 + 75 * (digit < 26);
		};

		/**
		 * Bias adaptation function as per section 3.4 of RFC 3492.
		 * https://tools.ietf.org/html/rfc3492#section-3.4
		 */
		var adapt = function (delta, numPoints, firstTime) {
		  var k = 0;
		  delta = firstTime ? floor(delta / damp) : delta >> 1;
		  delta += floor(delta / numPoints);
		  while (delta > baseMinusTMin * tMax >> 1) {
		    delta = floor(delta / baseMinusTMin);
		    k += base;
		  }
		  return floor(k + (baseMinusTMin + 1) * delta / (delta + skew));
		};

		/**
		 * Converts a string of Unicode symbols (e.g. a domain name label) to a
		 * Punycode string of ASCII-only symbols.
		 */
		var encode = function (input) {
		  var output = [];

		  // Convert the input in UCS-2 to an array of Unicode code points.
		  input = ucs2decode(input);

		  // Cache the length.
		  var inputLength = input.length;

		  // Initialize the state.
		  var n = initialN;
		  var delta = 0;
		  var bias = initialBias;
		  var i, currentValue;

		  // Handle the basic code points.
		  for (i = 0; i < input.length; i++) {
		    currentValue = input[i];
		    if (currentValue < 0x80) {
		      push(output, fromCharCode(currentValue));
		    }
		  }

		  var basicLength = output.length; // number of basic code points.
		  var handledCPCount = basicLength; // number of code points that have been handled;

		  // Finish the basic string with a delimiter unless it's empty.
		  if (basicLength) {
		    push(output, delimiter);
		  }

		  // Main encoding loop:
		  while (handledCPCount < inputLength) {
		    // All non-basic code points < n have been handled already. Find the next larger one:
		    var m = maxInt;
		    for (i = 0; i < input.length; i++) {
		      currentValue = input[i];
		      if (currentValue >= n && currentValue < m) {
		        m = currentValue;
		      }
		    }

		    // Increase `delta` enough to advance the decoder's <n,i> state to <m,0>, but guard against overflow.
		    var handledCPCountPlusOne = handledCPCount + 1;
		    if (m - n > floor((maxInt - delta) / handledCPCountPlusOne)) {
		      throw new $RangeError(OVERFLOW_ERROR);
		    }

		    delta += (m - n) * handledCPCountPlusOne;
		    n = m;

		    for (i = 0; i < input.length; i++) {
		      currentValue = input[i];
		      if (currentValue < n && ++delta > maxInt) {
		        throw new $RangeError(OVERFLOW_ERROR);
		      }
		      if (currentValue === n) {
		        // Represent delta as a generalized variable-length integer.
		        var q = delta;
		        var k = base;
		        while (true) {
		          var t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
		          if (q < t) break;
		          var qMinusT = q - t;
		          var baseMinusT = base - t;
		          push(output, fromCharCode(digitToBasic(t + qMinusT % baseMinusT)));
		          q = floor(qMinusT / baseMinusT);
		          k += base;
		        }

		        push(output, fromCharCode(digitToBasic(q)));
		        bias = adapt(delta, handledCPCountPlusOne, handledCPCount === basicLength);
		        delta = 0;
		        handledCPCount++;
		      }
		    }

		    delta++;
		    n++;
		  }
		  return join(output, '');
		};

		stringPunycodeToAscii = function (input) {
		  var encoded = [];
		  var labels = split(replace(toLowerCase(input), regexSeparators, '\u002E'), '.');
		  var i, label;
		  for (i = 0; i < labels.length; i++) {
		    label = labels[i];
		    push(encoded, exec(regexNonASCII, label) ? 'xn--' + encode(label) : label);
		  }
		  return join(encoded, '.');
		};
		return stringPunycodeToAscii;
	}

	var validateArgumentsLength;
	var hasRequiredValidateArgumentsLength;

	function requireValidateArgumentsLength () {
		if (hasRequiredValidateArgumentsLength) return validateArgumentsLength;
		hasRequiredValidateArgumentsLength = 1;
		var $TypeError = TypeError;

		validateArgumentsLength = function (passed, required) {
		  if (passed < required) throw new $TypeError('Not enough arguments');
		  return passed;
		};
		return validateArgumentsLength;
	}

	var es_string_fromCodePoint = {};

	var hasRequiredEs_string_fromCodePoint;

	function requireEs_string_fromCodePoint () {
		if (hasRequiredEs_string_fromCodePoint) return es_string_fromCodePoint;
		hasRequiredEs_string_fromCodePoint = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThis();
		var toAbsoluteIndex = requireToAbsoluteIndex();

		var $RangeError = RangeError;
		var fromCharCode = String.fromCharCode;
		// eslint-disable-next-line es/no-string-fromcodepoint -- required for testing
		var $fromCodePoint = String.fromCodePoint;
		var join = uncurryThis([].join);

		// length should be 1, old FF problem
		var INCORRECT_LENGTH = !!$fromCodePoint && $fromCodePoint.length !== 1;

		// `String.fromCodePoint` method
		// https://tc39.es/ecma262/#sec-string.fromcodepoint
		$({ target: 'String', stat: true, arity: 1, forced: INCORRECT_LENGTH }, {
		  // eslint-disable-next-line no-unused-vars -- required for `.length`
		  fromCodePoint: function fromCodePoint(x) {
		    var elements = [];
		    var length = arguments.length;
		    var i = 0;
		    var code;
		    while (length > i) {
		      code = +arguments[i++];
		      if (toAbsoluteIndex(code, 0x10FFFF) !== code) throw new $RangeError(code + ' is not a valid code point');
		      elements[i] = code < 0x10000
		        ? fromCharCode(code)
		        : fromCharCode(((code -= 0x10000) >> 10) + 0xD800, code % 0x400 + 0xDC00);
		    } return join(elements, '');
		  }
		});
		return es_string_fromCodePoint;
	}

	var safeGetBuiltIn;
	var hasRequiredSafeGetBuiltIn;

	function requireSafeGetBuiltIn () {
		if (hasRequiredSafeGetBuiltIn) return safeGetBuiltIn;
		hasRequiredSafeGetBuiltIn = 1;
		var globalThis = requireGlobalThis();
		var DESCRIPTORS = requireDescriptors();

		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Avoid NodeJS experimental warning
		safeGetBuiltIn = function (name) {
		  if (!DESCRIPTORS) return globalThis[name];
		  var descriptor = getOwnPropertyDescriptor(globalThis, name);
		  return descriptor && descriptor.value;
		};
		return safeGetBuiltIn;
	}

	var arraySort;
	var hasRequiredArraySort;

	function requireArraySort () {
		if (hasRequiredArraySort) return arraySort;
		hasRequiredArraySort = 1;
		var arraySlice = requireArraySlice();

		var floor = Math.floor;

		var sort = function (array, comparefn) {
		  var length = array.length;

		  if (length < 8) {
		    // insertion sort
		    var i = 1;
		    var element, j;

		    while (i < length) {
		      j = i;
		      element = array[i];
		      while (j && comparefn(array[j - 1], element) > 0) {
		        array[j] = array[--j];
		      }
		      if (j !== i++) array[j] = element;
		    }
		  } else {
		    // merge sort
		    var middle = floor(length / 2);
		    var left = sort(arraySlice(array, 0, middle), comparefn);
		    var right = sort(arraySlice(array, middle), comparefn);
		    var llength = left.length;
		    var rlength = right.length;
		    var lindex = 0;
		    var rindex = 0;

		    while (lindex < llength || rindex < rlength) {
		      array[lindex + rindex] = (lindex < llength && rindex < rlength)
		        ? comparefn(left[lindex], right[rindex]) <= 0 ? left[lindex++] : right[rindex++]
		        : lindex < llength ? left[lindex++] : right[rindex++];
		    }
		  }

		  return array;
		};

		arraySort = sort;
		return arraySort;
	}

	var web_urlSearchParams_constructor;
	var hasRequiredWeb_urlSearchParams_constructor;

	function requireWeb_urlSearchParams_constructor () {
		if (hasRequiredWeb_urlSearchParams_constructor) return web_urlSearchParams_constructor;
		hasRequiredWeb_urlSearchParams_constructor = 1;
		// TODO: in core-js@4, move /modules/ dependencies to public entries for better optimization by tools like `preset-env`
		requireEs_array_iterator();
		requireEs_string_fromCodePoint();
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var safeGetBuiltIn = requireSafeGetBuiltIn();
		var getBuiltIn = requireGetBuiltIn();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var DESCRIPTORS = requireDescriptors();
		var USE_NATIVE_URL = requireUrlConstructorDetection();
		var defineBuiltIn = requireDefineBuiltIn();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var defineBuiltIns = requireDefineBuiltIns();
		var setToStringTag = requireSetToStringTag();
		var createIteratorConstructor = requireIteratorCreateConstructor();
		var InternalStateModule = requireInternalState();
		var anInstance = requireAnInstance();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var bind = requireFunctionBindContext();
		var classof = requireClassof();
		var anObject = requireAnObject();
		var isObject = requireIsObject();
		var $toString = requireToString();
		var create = requireObjectCreate();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var getIterator = requireGetIterator();
		var getIteratorMethod = requireGetIteratorMethod();
		var createIterResultObject = requireCreateIterResultObject();
		var validateArgumentsLength = requireValidateArgumentsLength();
		var wellKnownSymbol = requireWellKnownSymbol();
		var arraySort = requireArraySort();

		var ITERATOR = wellKnownSymbol('iterator');
		var URL_SEARCH_PARAMS = 'URLSearchParams';
		var URL_SEARCH_PARAMS_ITERATOR = URL_SEARCH_PARAMS + 'Iterator';
		var setInternalState = InternalStateModule.set;
		var getInternalParamsState = InternalStateModule.getterFor(URL_SEARCH_PARAMS);
		var getInternalIteratorState = InternalStateModule.getterFor(URL_SEARCH_PARAMS_ITERATOR);

		var nativeFetch = safeGetBuiltIn('fetch');
		var NativeRequest = safeGetBuiltIn('Request');
		var Headers = safeGetBuiltIn('Headers');
		var RequestPrototype = NativeRequest && NativeRequest.prototype;
		var HeadersPrototype = Headers && Headers.prototype;
		var TypeError = globalThis.TypeError;
		var encodeURIComponent = globalThis.encodeURIComponent;
		var fromCharCode = String.fromCharCode;
		var fromCodePoint = getBuiltIn('String', 'fromCodePoint');
		var $parseInt = parseInt;
		var charAt = uncurryThis(''.charAt);
		var join = uncurryThis([].join);
		var push = uncurryThis([].push);
		var replace = uncurryThis(''.replace);
		var shift = uncurryThis([].shift);
		var splice = uncurryThis([].splice);
		var split = uncurryThis(''.split);
		var stringSlice = uncurryThis(''.slice);
		var exec = uncurryThis(/./.exec);

		var plus = /\+/g;
		var FALLBACK_REPLACER = '\uFFFD';
		var VALID_HEX = /^[0-9a-f]+$/i;

		var parseHexOctet = function (string, start) {
		  var substr = stringSlice(string, start, start + 2);
		  if (!exec(VALID_HEX, substr)) return NaN;

		  return $parseInt(substr, 16);
		};

		var getLeadingOnes = function (octet) {
		  var count = 0;
		  for (var mask = 0x80; mask > 0 && (octet & mask) !== 0; mask >>= 1) {
		    count++;
		  }
		  return count;
		};

		var utf8Decode = function (octets) {
		  var codePoint = null;

		  switch (octets.length) {
		    case 1:
		      codePoint = octets[0];
		      break;
		    case 2:
		      codePoint = (octets[0] & 0x1F) << 6 | (octets[1] & 0x3F);
		      break;
		    case 3:
		      codePoint = (octets[0] & 0x0F) << 12 | (octets[1] & 0x3F) << 6 | (octets[2] & 0x3F);
		      break;
		    case 4:
		      codePoint = (octets[0] & 0x07) << 18 | (octets[1] & 0x3F) << 12 | (octets[2] & 0x3F) << 6 | (octets[3] & 0x3F);
		      break;
		  }

		  return codePoint > 0x10FFFF ? null : codePoint;
		};

		var decode = function (input) {
		  input = replace(input, plus, ' ');
		  var length = input.length;
		  var result = '';
		  var i = 0;

		  while (i < length) {
		    var decodedChar = charAt(input, i);

		    if (decodedChar === '%') {
		      if (charAt(input, i + 1) === '%' || i + 3 > length) {
		        result += '%';
		        i++;
		        continue;
		      }

		      var octet = parseHexOctet(input, i + 1);

		      // eslint-disable-next-line no-self-compare -- NaN check
		      if (octet !== octet) {
		        result += decodedChar;
		        i++;
		        continue;
		      }

		      i += 2;
		      var byteSequenceLength = getLeadingOnes(octet);

		      if (byteSequenceLength === 0) {
		        decodedChar = fromCharCode(octet);
		      } else {
		        if (byteSequenceLength === 1 || byteSequenceLength > 4) {
		          result += FALLBACK_REPLACER;
		          i++;
		          continue;
		        }

		        var octets = [octet];
		        var sequenceIndex = 1;

		        while (sequenceIndex < byteSequenceLength) {
		          i++;
		          if (i + 3 > length || charAt(input, i) !== '%') break;

		          var nextByte = parseHexOctet(input, i + 1);

		          // eslint-disable-next-line no-self-compare -- NaN check
		          if (nextByte !== nextByte) {
		            i += 3;
		            break;
		          }
		          if (nextByte > 191 || nextByte < 128) break;

		          push(octets, nextByte);
		          i += 2;
		          sequenceIndex++;
		        }

		        if (octets.length !== byteSequenceLength) {
		          result += FALLBACK_REPLACER;
		          continue;
		        }

		        var codePoint = utf8Decode(octets);
		        if (codePoint === null) {
		          result += FALLBACK_REPLACER;
		        } else {
		          decodedChar = fromCodePoint(codePoint);
		        }
		      }
		    }

		    result += decodedChar;
		    i++;
		  }

		  return result;
		};

		var find = /[!'()~]|%20/g;

		var replacements = {
		  '!': '%21',
		  "'": '%27',
		  '(': '%28',
		  ')': '%29',
		  '~': '%7E',
		  '%20': '+'
		};

		var replacer = function (match) {
		  return replacements[match];
		};

		var serialize = function (it) {
		  return replace(encodeURIComponent(it), find, replacer);
		};

		var URLSearchParamsIterator = createIteratorConstructor(function Iterator(params, kind) {
		  setInternalState(this, {
		    type: URL_SEARCH_PARAMS_ITERATOR,
		    target: getInternalParamsState(params).entries,
		    index: 0,
		    kind: kind
		  });
		}, URL_SEARCH_PARAMS, function next() {
		  var state = getInternalIteratorState(this);
		  var target = state.target;
		  var index = state.index++;
		  if (!target || index >= target.length) {
		    state.target = null;
		    return createIterResultObject(undefined, true);
		  }
		  var entry = target[index];
		  switch (state.kind) {
		    case 'keys': return createIterResultObject(entry.key, false);
		    case 'values': return createIterResultObject(entry.value, false);
		  } return createIterResultObject([entry.key, entry.value], false);
		}, true);

		var URLSearchParamsState = function (init) {
		  this.entries = [];
		  this.url = null;

		  if (init !== undefined) {
		    if (isObject(init)) this.parseObject(init);
		    else this.parseQuery(typeof init == 'string' ? charAt(init, 0) === '?' ? stringSlice(init, 1) : init : $toString(init));
		  }
		};

		URLSearchParamsState.prototype = {
		  type: URL_SEARCH_PARAMS,
		  bindURL: function (url) {
		    this.url = url;
		    this.update();
		  },
		  parseObject: function (object) {
		    var entries = this.entries;
		    var iteratorMethod = getIteratorMethod(object);
		    var iterator, next, step, entryIterator, entryNext, first, second;

		    if (iteratorMethod) {
		      iterator = getIterator(object, iteratorMethod);
		      next = iterator.next;
		      while (!(step = call(next, iterator)).done) {
		        entryIterator = getIterator(anObject(step.value));
		        entryNext = entryIterator.next;
		        if (
		          (first = call(entryNext, entryIterator)).done ||
		          (second = call(entryNext, entryIterator)).done ||
		          !call(entryNext, entryIterator).done
		        ) throw new TypeError('Expected sequence with length 2');
		        push(entries, { key: $toString(first.value), value: $toString(second.value) });
		      }
		    } else for (var key in object) if (hasOwn(object, key)) {
		      push(entries, { key: key, value: $toString(object[key]) });
		    }
		  },
		  parseQuery: function (query) {
		    if (query) {
		      var entries = this.entries;
		      var attributes = split(query, '&');
		      var index = 0;
		      var attribute, entry;
		      while (index < attributes.length) {
		        attribute = attributes[index++];
		        if (attribute.length) {
		          entry = split(attribute, '=');
		          push(entries, {
		            key: decode(shift(entry)),
		            value: decode(join(entry, '='))
		          });
		        }
		      }
		    }
		  },
		  serialize: function () {
		    var entries = this.entries;
		    var result = [];
		    var index = 0;
		    var entry;
		    while (index < entries.length) {
		      entry = entries[index++];
		      push(result, serialize(entry.key) + '=' + serialize(entry.value));
		    } return join(result, '&');
		  },
		  update: function () {
		    this.entries.length = 0;
		    this.parseQuery(this.url.query);
		  },
		  updateURL: function () {
		    if (this.url) this.url.update();
		  }
		};

		// `URLSearchParams` constructor
		// https://url.spec.whatwg.org/#interface-urlsearchparams
		var URLSearchParamsConstructor = function URLSearchParams(/* init */) {
		  anInstance(this, URLSearchParamsPrototype);
		  var init = arguments.length > 0 ? arguments[0] : undefined;
		  var state = setInternalState(this, new URLSearchParamsState(init));
		  if (!DESCRIPTORS) this.size = state.entries.length;
		};

		var URLSearchParamsPrototype = URLSearchParamsConstructor.prototype;

		defineBuiltIns(URLSearchParamsPrototype, {
		  // `URLSearchParams.prototype.append` method
		  // https://url.spec.whatwg.org/#dom-urlsearchparams-append
		  append: function append(name, value) {
		    var state = getInternalParamsState(this);
		    validateArgumentsLength(arguments.length, 2);
		    push(state.entries, { key: $toString(name), value: $toString(value) });
		    if (!DESCRIPTORS) this.length++;
		    state.updateURL();
		  },
		  // `URLSearchParams.prototype.delete` method
		  // https://url.spec.whatwg.org/#dom-urlsearchparams-delete
		  'delete': function (name /* , value */) {
		    var state = getInternalParamsState(this);
		    var length = validateArgumentsLength(arguments.length, 1);
		    var entries = state.entries;
		    var key = $toString(name);
		    var $value = length < 2 ? undefined : arguments[1];
		    var value = $value === undefined ? $value : $toString($value);
		    var index = 0;
		    while (index < entries.length) {
		      var entry = entries[index];
		      if (entry.key === key && (value === undefined || entry.value === value)) {
		        splice(entries, index, 1);
		        if (value !== undefined) break;
		      } else index++;
		    }
		    if (!DESCRIPTORS) this.size = entries.length;
		    state.updateURL();
		  },
		  // `URLSearchParams.prototype.get` method
		  // https://url.spec.whatwg.org/#dom-urlsearchparams-get
		  get: function get(name) {
		    var entries = getInternalParamsState(this).entries;
		    validateArgumentsLength(arguments.length, 1);
		    var key = $toString(name);
		    var index = 0;
		    for (; index < entries.length; index++) {
		      if (entries[index].key === key) return entries[index].value;
		    }
		    return null;
		  },
		  // `URLSearchParams.prototype.getAll` method
		  // https://url.spec.whatwg.org/#dom-urlsearchparams-getall
		  getAll: function getAll(name) {
		    var entries = getInternalParamsState(this).entries;
		    validateArgumentsLength(arguments.length, 1);
		    var key = $toString(name);
		    var result = [];
		    var index = 0;
		    for (; index < entries.length; index++) {
		      if (entries[index].key === key) push(result, entries[index].value);
		    }
		    return result;
		  },
		  // `URLSearchParams.prototype.has` method
		  // https://url.spec.whatwg.org/#dom-urlsearchparams-has
		  has: function has(name /* , value */) {
		    var entries = getInternalParamsState(this).entries;
		    var length = validateArgumentsLength(arguments.length, 1);
		    var key = $toString(name);
		    var $value = length < 2 ? undefined : arguments[1];
		    var value = $value === undefined ? $value : $toString($value);
		    var index = 0;
		    while (index < entries.length) {
		      var entry = entries[index++];
		      if (entry.key === key && (value === undefined || entry.value === value)) return true;
		    }
		    return false;
		  },
		  // `URLSearchParams.prototype.set` method
		  // https://url.spec.whatwg.org/#dom-urlsearchparams-set
		  set: function set(name, value) {
		    var state = getInternalParamsState(this);
		    validateArgumentsLength(arguments.length, 1);
		    var entries = state.entries;
		    var found = false;
		    var key = $toString(name);
		    var val = $toString(value);
		    var index = 0;
		    var entry;
		    for (; index < entries.length; index++) {
		      entry = entries[index];
		      if (entry.key === key) {
		        if (found) splice(entries, index--, 1);
		        else {
		          found = true;
		          entry.value = val;
		        }
		      }
		    }
		    if (!found) push(entries, { key: key, value: val });
		    if (!DESCRIPTORS) this.size = entries.length;
		    state.updateURL();
		  },
		  // `URLSearchParams.prototype.sort` method
		  // https://url.spec.whatwg.org/#dom-urlsearchparams-sort
		  sort: function sort() {
		    var state = getInternalParamsState(this);
		    arraySort(state.entries, function (a, b) {
		      return a.key > b.key ? 1 : -1;
		    });
		    state.updateURL();
		  },
		  // `URLSearchParams.prototype.forEach` method
		  forEach: function forEach(callback /* , thisArg */) {
		    var entries = getInternalParamsState(this).entries;
		    var boundFunction = bind(callback, arguments.length > 1 ? arguments[1] : undefined);
		    var index = 0;
		    var entry;
		    while (index < entries.length) {
		      entry = entries[index++];
		      boundFunction(entry.value, entry.key, this);
		    }
		  },
		  // `URLSearchParams.prototype.keys` method
		  keys: function keys() {
		    return new URLSearchParamsIterator(this, 'keys');
		  },
		  // `URLSearchParams.prototype.values` method
		  values: function values() {
		    return new URLSearchParamsIterator(this, 'values');
		  },
		  // `URLSearchParams.prototype.entries` method
		  entries: function entries() {
		    return new URLSearchParamsIterator(this, 'entries');
		  }
		}, { enumerable: true });

		// `URLSearchParams.prototype[@@iterator]` method
		defineBuiltIn(URLSearchParamsPrototype, ITERATOR, URLSearchParamsPrototype.entries, { name: 'entries' });

		// `URLSearchParams.prototype.toString` method
		// https://url.spec.whatwg.org/#urlsearchparams-stringification-behavior
		defineBuiltIn(URLSearchParamsPrototype, 'toString', function toString() {
		  return getInternalParamsState(this).serialize();
		}, { enumerable: true });

		// `URLSearchParams.prototype.size` getter
		// https://github.com/whatwg/url/pull/734
		if (DESCRIPTORS) defineBuiltInAccessor(URLSearchParamsPrototype, 'size', {
		  get: function size() {
		    return getInternalParamsState(this).entries.length;
		  },
		  configurable: true,
		  enumerable: true
		});

		setToStringTag(URLSearchParamsConstructor, URL_SEARCH_PARAMS);

		$({ global: true, constructor: true, forced: !USE_NATIVE_URL }, {
		  URLSearchParams: URLSearchParamsConstructor
		});

		// Wrap `fetch` and `Request` for correct work with polyfilled `URLSearchParams`
		if (!USE_NATIVE_URL && isCallable(Headers)) {
		  var headersHas = uncurryThis(HeadersPrototype.has);
		  var headersSet = uncurryThis(HeadersPrototype.set);

		  var wrapRequestOptions = function (init) {
		    if (isObject(init)) {
		      var body = init.body;
		      var headers;
		      if (classof(body) === URL_SEARCH_PARAMS) {
		        headers = init.headers ? new Headers(init.headers) : new Headers();
		        if (!headersHas(headers, 'content-type')) {
		          headersSet(headers, 'content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
		        }
		        return create(init, {
		          body: createPropertyDescriptor(0, $toString(body)),
		          headers: createPropertyDescriptor(0, headers)
		        });
		      }
		    } return init;
		  };

		  if (isCallable(nativeFetch)) {
		    $({ global: true, enumerable: true, dontCallGetSet: true, forced: true }, {
		      fetch: function fetch(input /* , init */) {
		        return nativeFetch(input, arguments.length > 1 ? wrapRequestOptions(arguments[1]) : {});
		      }
		    });
		  }

		  if (isCallable(NativeRequest)) {
		    var RequestConstructor = function Request(input /* , init */) {
		      anInstance(this, RequestPrototype);
		      return new NativeRequest(input, arguments.length > 1 ? wrapRequestOptions(arguments[1]) : {});
		    };

		    RequestPrototype.constructor = RequestConstructor;
		    RequestConstructor.prototype = RequestPrototype;

		    $({ global: true, constructor: true, dontCallGetSet: true, forced: true }, {
		      Request: RequestConstructor
		    });
		  }
		}

		web_urlSearchParams_constructor = {
		  URLSearchParams: URLSearchParamsConstructor,
		  getState: getInternalParamsState
		};
		return web_urlSearchParams_constructor;
	}

	var hasRequiredWeb_url_constructor;

	function requireWeb_url_constructor () {
		if (hasRequiredWeb_url_constructor) return web_url_constructor;
		hasRequiredWeb_url_constructor = 1;
		// TODO: in core-js@4, move /modules/ dependencies to public entries for better optimization by tools like `preset-env`
		requireEs_string_iterator();
		var $ = require_export();
		var DESCRIPTORS = requireDescriptors();
		var USE_NATIVE_URL = requireUrlConstructorDetection();
		var globalThis = requireGlobalThis();
		var bind = requireFunctionBindContext();
		var uncurryThis = requireFunctionUncurryThis();
		var defineBuiltIn = requireDefineBuiltIn();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var anInstance = requireAnInstance();
		var hasOwn = requireHasOwnProperty();
		var assign = requireObjectAssign();
		var arrayFrom = requireArrayFrom();
		var arraySlice = requireArraySlice();
		var codeAt = requireStringMultibyte().codeAt;
		var toASCII = requireStringPunycodeToAscii();
		var $toString = requireToString();
		var setToStringTag = requireSetToStringTag();
		var validateArgumentsLength = requireValidateArgumentsLength();
		var URLSearchParamsModule = requireWeb_urlSearchParams_constructor();
		var InternalStateModule = requireInternalState();

		var setInternalState = InternalStateModule.set;
		var getInternalURLState = InternalStateModule.getterFor('URL');
		var URLSearchParams = URLSearchParamsModule.URLSearchParams;
		var getInternalSearchParamsState = URLSearchParamsModule.getState;

		var NativeURL = globalThis.URL;
		var TypeError = globalThis.TypeError;
		var parseInt = globalThis.parseInt;
		var floor = Math.floor;
		var pow = Math.pow;
		var charAt = uncurryThis(''.charAt);
		var exec = uncurryThis(/./.exec);
		var join = uncurryThis([].join);
		var numberToString = uncurryThis(1.1.toString);
		var pop = uncurryThis([].pop);
		var push = uncurryThis([].push);
		var replace = uncurryThis(''.replace);
		var shift = uncurryThis([].shift);
		var split = uncurryThis(''.split);
		var stringSlice = uncurryThis(''.slice);
		var toLowerCase = uncurryThis(''.toLowerCase);
		var unshift = uncurryThis([].unshift);

		var INVALID_AUTHORITY = 'Invalid authority';
		var INVALID_SCHEME = 'Invalid scheme';
		var INVALID_HOST = 'Invalid host';
		var INVALID_PORT = 'Invalid port';

		var ALPHA = /[a-z]/i;
		// eslint-disable-next-line regexp/no-obscure-range -- safe
		var ALPHANUMERIC = /[\d+-.a-z]/i;
		var DIGIT = /\d/;
		var HEX_START = /^0x/i;
		var OCT = /^[0-7]+$/;
		var DEC = /^\d+$/;
		var HEX = /^[\da-f]+$/i;
		/* eslint-disable regexp/no-control-character -- safe */
		var FORBIDDEN_HOST_CODE_POINT = /[\0\t\n\r #%/:<>?@[\\\]^|]/;
		var FORBIDDEN_HOST_CODE_POINT_EXCLUDING_PERCENT = /[\0\t\n\r #/:<>?@[\\\]^|]/;
		var LEADING_C0_CONTROL_OR_SPACE = /^[\u0000-\u0020]+/;
		var TRAILING_C0_CONTROL_OR_SPACE = /(^|[^\u0000-\u0020])[\u0000-\u0020]+$/;
		var TAB_AND_NEW_LINE = /[\t\n\r]/g;
		/* eslint-enable regexp/no-control-character -- safe */
		// eslint-disable-next-line no-unassigned-vars -- expected `undefined` value
		var EOF;

		// https://url.spec.whatwg.org/#ipv4-number-parser
		var parseIPv4 = function (input) {
		  var parts = split(input, '.');
		  var partsLength, numbers, index, part, radix, number, ipv4;
		  if (parts.length && parts[parts.length - 1] === '') {
		    parts.length--;
		  }
		  partsLength = parts.length;
		  if (partsLength > 4) return input;
		  numbers = [];
		  for (index = 0; index < partsLength; index++) {
		    part = parts[index];
		    if (part === '') return input;
		    radix = 10;
		    if (part.length > 1 && charAt(part, 0) === '0') {
		      radix = exec(HEX_START, part) ? 16 : 8;
		      part = stringSlice(part, radix === 8 ? 1 : 2);
		    }
		    if (part === '') {
		      number = 0;
		    } else {
		      if (!exec(radix === 10 ? DEC : radix === 8 ? OCT : HEX, part)) return input;
		      number = parseInt(part, radix);
		    }
		    push(numbers, number);
		  }
		  for (index = 0; index < partsLength; index++) {
		    number = numbers[index];
		    if (index === partsLength - 1) {
		      if (number >= pow(256, 5 - partsLength)) return null;
		    } else if (number > 255) return null;
		  }
		  ipv4 = pop(numbers);
		  for (index = 0; index < numbers.length; index++) {
		    ipv4 += numbers[index] * pow(256, 3 - index);
		  }
		  return ipv4;
		};

		// https://url.spec.whatwg.org/#concept-ipv6-parser
		// eslint-disable-next-line max-statements -- TODO
		var parseIPv6 = function (input) {
		  var address = [0, 0, 0, 0, 0, 0, 0, 0];
		  var pieceIndex = 0;
		  var compress = null;
		  var pointer = 0;
		  var value, length, numbersSeen, ipv4Piece, number, swaps, swap;

		  var chr = function () {
		    return charAt(input, pointer);
		  };

		  if (chr() === ':') {
		    if (charAt(input, 1) !== ':') return;
		    pointer += 2;
		    pieceIndex++;
		    compress = pieceIndex;
		  }
		  while (chr()) {
		    if (pieceIndex === 8) return;
		    if (chr() === ':') {
		      if (compress !== null) return;
		      pointer++;
		      pieceIndex++;
		      compress = pieceIndex;
		      continue;
		    }
		    value = length = 0;
		    while (length < 4 && exec(HEX, chr())) {
		      value = value * 16 + parseInt(chr(), 16);
		      pointer++;
		      length++;
		    }
		    if (chr() === '.') {
		      if (length === 0) return;
		      pointer -= length;
		      if (pieceIndex > 6) return;
		      numbersSeen = 0;
		      while (chr()) {
		        ipv4Piece = null;
		        if (numbersSeen > 0) {
		          if (chr() === '.' && numbersSeen < 4) pointer++;
		          else return;
		        }
		        if (!exec(DIGIT, chr())) return;
		        while (exec(DIGIT, chr())) {
		          number = parseInt(chr(), 10);
		          if (ipv4Piece === null) ipv4Piece = number;
		          else if (ipv4Piece === 0) return;
		          else ipv4Piece = ipv4Piece * 10 + number;
		          if (ipv4Piece > 255) return;
		          pointer++;
		        }
		        address[pieceIndex] = address[pieceIndex] * 256 + ipv4Piece;
		        numbersSeen++;
		        if (numbersSeen === 2 || numbersSeen === 4) pieceIndex++;
		      }
		      if (numbersSeen !== 4) return;
		      break;
		    } else if (chr() === ':') {
		      pointer++;
		      if (!chr()) return;
		    } else if (chr()) return;
		    address[pieceIndex++] = value;
		  }
		  if (compress !== null) {
		    swaps = pieceIndex - compress;
		    pieceIndex = 7;
		    while (pieceIndex !== 0 && swaps > 0) {
		      swap = address[pieceIndex];
		      address[pieceIndex--] = address[compress + swaps - 1];
		      address[compress + --swaps] = swap;
		    }
		  } else if (pieceIndex !== 8) return;
		  return address;
		};

		var findLongestZeroSequence = function (ipv6) {
		  var maxIndex = null;
		  var maxLength = 1;
		  var currStart = null;
		  var currLength = 0;
		  var index = 0;
		  for (; index < 8; index++) {
		    if (ipv6[index] !== 0) {
		      if (currLength > maxLength) {
		        maxIndex = currStart;
		        maxLength = currLength;
		      }
		      currStart = null;
		      currLength = 0;
		    } else {
		      if (currStart === null) currStart = index;
		      ++currLength;
		    }
		  }
		  return currLength > maxLength ? currStart : maxIndex;
		};

		// https://url.spec.whatwg.org/#host-serializing
		var serializeHost = function (host) {
		  var result, index, compress, ignore0;

		  // ipv4
		  if (typeof host == 'number') {
		    result = [];
		    for (index = 0; index < 4; index++) {
		      unshift(result, host % 256);
		      host = floor(host / 256);
		    }
		    return join(result, '.');
		  }

		  // ipv6
		  if (typeof host == 'object') {
		    result = '';
		    compress = findLongestZeroSequence(host);
		    for (index = 0; index < 8; index++) {
		      if (ignore0 && host[index] === 0) continue;
		      if (ignore0) ignore0 = false;
		      if (compress === index) {
		        result += index ? ':' : '::';
		        ignore0 = true;
		      } else {
		        result += numberToString(host[index], 16);
		        if (index < 7) result += ':';
		      }
		    }
		    return '[' + result + ']';
		  }

		  return host;
		};

		var C0ControlPercentEncodeSet = {};
		var fragmentPercentEncodeSet = assign({}, C0ControlPercentEncodeSet, {
		  ' ': 1, '"': 1, '<': 1, '>': 1, '`': 1
		});
		var pathPercentEncodeSet = assign({}, fragmentPercentEncodeSet, {
		  '#': 1, '?': 1, '{': 1, '}': 1
		});
		var userinfoPercentEncodeSet = assign({}, pathPercentEncodeSet, {
		  '/': 1, ':': 1, ';': 1, '=': 1, '@': 1, '[': 1, '\\': 1, ']': 1, '^': 1, '|': 1
		});

		var percentEncode = function (chr, set) {
		  var code = codeAt(chr, 0);
		  return code > 0x20 && code < 0x7F && !hasOwn(set, chr) ? chr : encodeURIComponent(chr);
		};

		// https://url.spec.whatwg.org/#special-scheme
		var specialSchemes = {
		  ftp: 21,
		  file: null,
		  http: 80,
		  https: 443,
		  ws: 80,
		  wss: 443
		};

		// https://url.spec.whatwg.org/#windows-drive-letter
		var isWindowsDriveLetter = function (string, normalized) {
		  var second;
		  return string.length === 2 && exec(ALPHA, charAt(string, 0))
		    && ((second = charAt(string, 1)) === ':' || (!normalized && second === '|'));
		};

		// https://url.spec.whatwg.org/#start-with-a-windows-drive-letter
		var startsWithWindowsDriveLetter = function (string) {
		  var third;
		  return string.length > 1 && isWindowsDriveLetter(stringSlice(string, 0, 2)) && (
		    string.length === 2 ||
		    ((third = charAt(string, 2)) === '/' || third === '\\' || third === '?' || third === '#')
		  );
		};

		// https://url.spec.whatwg.org/#single-dot-path-segment
		var isSingleDot = function (segment) {
		  return segment === '.' || toLowerCase(segment) === '%2e';
		};

		// https://url.spec.whatwg.org/#double-dot-path-segment
		var isDoubleDot = function (segment) {
		  segment = toLowerCase(segment);
		  return segment === '..' || segment === '%2e.' || segment === '.%2e' || segment === '%2e%2e';
		};

		// States:
		var SCHEME_START = {};
		var SCHEME = {};
		var NO_SCHEME = {};
		var SPECIAL_RELATIVE_OR_AUTHORITY = {};
		var PATH_OR_AUTHORITY = {};
		var RELATIVE = {};
		var RELATIVE_SLASH = {};
		var SPECIAL_AUTHORITY_SLASHES = {};
		var SPECIAL_AUTHORITY_IGNORE_SLASHES = {};
		var AUTHORITY = {};
		var HOST = {};
		var HOSTNAME = {};
		var PORT = {};
		var FILE = {};
		var FILE_SLASH = {};
		var FILE_HOST = {};
		var PATH_START = {};
		var PATH = {};
		var CANNOT_BE_A_BASE_URL_PATH = {};
		var QUERY = {};
		var FRAGMENT = {};

		var URLState = function (url, isBase, base) {
		  var urlString = $toString(url);
		  var baseState, failure, searchParams;
		  if (isBase) {
		    failure = this.parse(urlString);
		    if (failure) throw new TypeError(failure);
		    this.searchParams = null;
		  } else {
		    if (base !== undefined) baseState = new URLState(base, true);
		    failure = this.parse(urlString, null, baseState);
		    if (failure) throw new TypeError(failure);
		    searchParams = getInternalSearchParamsState(new URLSearchParams());
		    searchParams.bindURL(this);
		    this.searchParams = searchParams;
		  }
		};

		URLState.prototype = {
		  type: 'URL',
		  // https://url.spec.whatwg.org/#url-parsing
		  // eslint-disable-next-line max-statements -- TODO
		  parse: function (input, stateOverride, base) {
		    var url = this;
		    var state = stateOverride || SCHEME_START;
		    var pointer = 0;
		    var buffer = '';
		    var seenAt = false;
		    var seenBracket = false;
		    var seenPasswordToken = false;
		    var codePoints, chr, bufferCodePoints, failure;

		    input = $toString(input);

		    if (!stateOverride) {
		      url.scheme = '';
		      url.username = '';
		      url.password = '';
		      url.host = null;
		      url.port = null;
		      url.path = [];
		      url.query = null;
		      url.fragment = null;
		      url.cannotBeABaseURL = false;
		      input = replace(input, LEADING_C0_CONTROL_OR_SPACE, '');
		      input = replace(input, TRAILING_C0_CONTROL_OR_SPACE, '$1');
		    }

		    input = replace(input, TAB_AND_NEW_LINE, '');

		    codePoints = arrayFrom(input);

		    while (pointer <= codePoints.length) {
		      chr = codePoints[pointer];
		      switch (state) {
		        case SCHEME_START:
		          if (chr && exec(ALPHA, chr)) {
		            buffer += toLowerCase(chr);
		            state = SCHEME;
		          } else if (!stateOverride) {
		            state = NO_SCHEME;
		            continue;
		          } else return INVALID_SCHEME;
		          break;

		        case SCHEME:
		          if (chr && (exec(ALPHANUMERIC, chr) || chr === '+' || chr === '-' || chr === '.')) {
		            buffer += toLowerCase(chr);
		          } else if (chr === ':') {
		            if (stateOverride && (
		              (url.isSpecial() !== hasOwn(specialSchemes, buffer)) ||
		              (buffer === 'file' && (url.includesCredentials() || url.port !== null)) ||
		              (url.scheme === 'file' && !url.host)
		            )) return;
		            url.scheme = buffer;
		            if (stateOverride) {
		              if (url.isSpecial() && specialSchemes[url.scheme] === url.port) url.port = null;
		              return;
		            }
		            buffer = '';
		            if (url.scheme === 'file') {
		              state = FILE;
		            } else if (url.isSpecial() && base && base.scheme === url.scheme) {
		              state = SPECIAL_RELATIVE_OR_AUTHORITY;
		            } else if (url.isSpecial()) {
		              state = SPECIAL_AUTHORITY_SLASHES;
		            } else if (codePoints[pointer + 1] === '/') {
		              state = PATH_OR_AUTHORITY;
		              pointer++;
		            } else {
		              url.cannotBeABaseURL = true;
		              push(url.path, '');
		              state = CANNOT_BE_A_BASE_URL_PATH;
		            }
		          } else if (!stateOverride) {
		            buffer = '';
		            state = NO_SCHEME;
		            pointer = 0;
		            continue;
		          } else return INVALID_SCHEME;
		          break;

		        case NO_SCHEME:
		          if (!base || (base.cannotBeABaseURL && chr !== '#')) return INVALID_SCHEME;
		          if (base.cannotBeABaseURL && chr === '#') {
		            url.scheme = base.scheme;
		            url.path = arraySlice(base.path);
		            url.query = base.query;
		            url.fragment = '';
		            url.cannotBeABaseURL = true;
		            state = FRAGMENT;
		            break;
		          }
		          state = base.scheme === 'file' ? FILE : RELATIVE;
		          continue;

		        case SPECIAL_RELATIVE_OR_AUTHORITY:
		          if (chr === '/' && codePoints[pointer + 1] === '/') {
		            state = SPECIAL_AUTHORITY_IGNORE_SLASHES;
		            pointer++;
		          } else {
		            state = RELATIVE;
		            continue;
		          } break;

		        case PATH_OR_AUTHORITY:
		          if (chr === '/') {
		            state = AUTHORITY;
		            break;
		          } else {
		            state = PATH;
		            continue;
		          }

		        case RELATIVE:
		          url.scheme = base.scheme;
		          if (chr === EOF) {
		            url.username = base.username;
		            url.password = base.password;
		            url.host = base.host;
		            url.port = base.port;
		            url.path = arraySlice(base.path);
		            url.query = base.query;
		          } else if (chr === '/' || (chr === '\\' && url.isSpecial())) {
		            state = RELATIVE_SLASH;
		          } else if (chr === '?') {
		            url.username = base.username;
		            url.password = base.password;
		            url.host = base.host;
		            url.port = base.port;
		            url.path = arraySlice(base.path);
		            url.query = '';
		            state = QUERY;
		          } else if (chr === '#') {
		            url.username = base.username;
		            url.password = base.password;
		            url.host = base.host;
		            url.port = base.port;
		            url.path = arraySlice(base.path);
		            url.query = base.query;
		            url.fragment = '';
		            state = FRAGMENT;
		          } else {
		            url.username = base.username;
		            url.password = base.password;
		            url.host = base.host;
		            url.port = base.port;
		            url.path = arraySlice(base.path);
		            url.path.length--;
		            state = PATH;
		            continue;
		          } break;

		        case RELATIVE_SLASH:
		          if (url.isSpecial() && (chr === '/' || chr === '\\')) {
		            state = SPECIAL_AUTHORITY_IGNORE_SLASHES;
		          } else if (chr === '/') {
		            state = AUTHORITY;
		          } else {
		            url.username = base.username;
		            url.password = base.password;
		            url.host = base.host;
		            url.port = base.port;
		            state = PATH;
		            continue;
		          } break;

		        case SPECIAL_AUTHORITY_SLASHES:
		          state = SPECIAL_AUTHORITY_IGNORE_SLASHES;
		          if (chr !== '/' || charAt(buffer, pointer + 1) !== '/') continue;
		          pointer++;
		          break;

		        case SPECIAL_AUTHORITY_IGNORE_SLASHES:
		          if (chr !== '/' && chr !== '\\') {
		            state = AUTHORITY;
		            continue;
		          } break;

		        case AUTHORITY:
		          if (chr === '@') {
		            if (seenAt) buffer = '%40' + buffer;
		            seenAt = true;
		            bufferCodePoints = arrayFrom(buffer);
		            for (var i = 0; i < bufferCodePoints.length; i++) {
		              var codePoint = bufferCodePoints[i];
		              if (codePoint === ':' && !seenPasswordToken) {
		                seenPasswordToken = true;
		                continue;
		              }
		              var encodedCodePoints = percentEncode(codePoint, userinfoPercentEncodeSet);
		              if (seenPasswordToken) url.password += encodedCodePoints;
		              else url.username += encodedCodePoints;
		            }
		            buffer = '';
		          } else if (
		            chr === EOF || chr === '/' || chr === '?' || chr === '#' ||
		            (chr === '\\' && url.isSpecial())
		          ) {
		            if (seenAt && buffer === '') return INVALID_AUTHORITY;
		            pointer -= arrayFrom(buffer).length + 1;
		            buffer = '';
		            state = HOST;
		          } else buffer += chr;
		          break;

		        case HOST:
		        case HOSTNAME:
		          if (stateOverride && url.scheme === 'file') {
		            state = FILE_HOST;
		            continue;
		          } else if (chr === ':' && !seenBracket) {
		            if (buffer === '') return INVALID_HOST;
		            failure = url.parseHost(buffer);
		            if (failure) return failure;
		            buffer = '';
		            state = PORT;
		            if (stateOverride === HOSTNAME) return;
		          } else if (
		            chr === EOF || chr === '/' || chr === '?' || chr === '#' ||
		            (chr === '\\' && url.isSpecial())
		          ) {
		            if (url.isSpecial() && buffer === '') return INVALID_HOST;
		            if (stateOverride && buffer === '' && (url.includesCredentials() || url.port !== null)) return;
		            failure = url.parseHost(buffer);
		            if (failure) return failure;
		            buffer = '';
		            state = PATH_START;
		            if (stateOverride) return;
		            continue;
		          } else {
		            if (chr === '[') seenBracket = true;
		            else if (chr === ']') seenBracket = false;
		            buffer += chr;
		          } break;

		        case PORT:
		          if (exec(DIGIT, chr)) {
		            buffer += chr;
		          } else if (
		            chr === EOF || chr === '/' || chr === '?' || chr === '#' ||
		            (chr === '\\' && url.isSpecial()) ||
		            stateOverride
		          ) {
		            if (buffer !== '') {
		              var port = parseInt(buffer, 10);
		              if (port > 0xFFFF) return INVALID_PORT;
		              url.port = (url.isSpecial() && port === specialSchemes[url.scheme]) ? null : port;
		              buffer = '';
		            }
		            if (stateOverride) return;
		            state = PATH_START;
		            continue;
		          } else return INVALID_PORT;
		          break;

		        case FILE:
		          url.scheme = 'file';
		          if (chr === '/' || chr === '\\') state = FILE_SLASH;
		          else if (base && base.scheme === 'file') {
		            switch (chr) {
		              case EOF:
		                url.host = base.host;
		                url.path = arraySlice(base.path);
		                url.query = base.query;
		                break;
		              case '?':
		                url.host = base.host;
		                url.path = arraySlice(base.path);
		                url.query = '';
		                state = QUERY;
		                break;
		              case '#':
		                url.host = base.host;
		                url.path = arraySlice(base.path);
		                url.query = base.query;
		                url.fragment = '';
		                state = FRAGMENT;
		                break;
		              default:
		                if (!startsWithWindowsDriveLetter(join(arraySlice(codePoints, pointer), ''))) {
		                  url.host = base.host;
		                  url.path = arraySlice(base.path);
		                  url.shortenPath();
		                }
		                state = PATH;
		                continue;
		            }
		          } else {
		            state = PATH;
		            continue;
		          } break;

		        case FILE_SLASH:
		          if (chr === '/' || chr === '\\') {
		            state = FILE_HOST;
		            break;
		          }
		          if (base && base.scheme === 'file' && !startsWithWindowsDriveLetter(join(arraySlice(codePoints, pointer), ''))) {
		            if (isWindowsDriveLetter(base.path[0], true)) push(url.path, base.path[0]);
		            else url.host = base.host;
		          }
		          state = PATH;
		          continue;

		        case FILE_HOST:
		          if (chr === EOF || chr === '/' || chr === '\\' || chr === '?' || chr === '#') {
		            if (!stateOverride && isWindowsDriveLetter(buffer)) {
		              state = PATH;
		            } else if (buffer === '') {
		              url.host = '';
		              if (stateOverride) return;
		              state = PATH_START;
		            } else {
		              failure = url.parseHost(buffer);
		              if (failure) return failure;
		              if (url.host === 'localhost') url.host = '';
		              if (stateOverride) return;
		              buffer = '';
		              state = PATH_START;
		            } continue;
		          } else buffer += chr;
		          break;

		        case PATH_START:
		          if (url.isSpecial()) {
		            state = PATH;
		            if (chr !== '/' && chr !== '\\') continue;
		          } else if (!stateOverride && chr === '?') {
		            url.query = '';
		            state = QUERY;
		          } else if (!stateOverride && chr === '#') {
		            url.fragment = '';
		            state = FRAGMENT;
		          } else if (chr !== EOF) {
		            state = PATH;
		            if (chr !== '/') continue;
		          } break;

		        case PATH:
		          if (
		            chr === EOF || chr === '/' ||
		            (chr === '\\' && url.isSpecial()) ||
		            (!stateOverride && (chr === '?' || chr === '#'))
		          ) {
		            if (isDoubleDot(buffer)) {
		              url.shortenPath();
		              if (chr !== '/' && !(chr === '\\' && url.isSpecial())) {
		                push(url.path, '');
		              }
		            } else if (isSingleDot(buffer)) {
		              if (chr !== '/' && !(chr === '\\' && url.isSpecial())) {
		                push(url.path, '');
		              }
		            } else {
		              if (url.scheme === 'file' && !url.path.length && isWindowsDriveLetter(buffer)) {
		                if (url.host) url.host = '';
		                buffer = charAt(buffer, 0) + ':'; // normalize windows drive letter
		              }
		              push(url.path, buffer);
		            }
		            buffer = '';
		            if (url.scheme === 'file' && (chr === EOF || chr === '?' || chr === '#')) {
		              while (url.path.length > 1 && url.path[0] === '') {
		                shift(url.path);
		              }
		            }
		            if (chr === '?') {
		              url.query = '';
		              state = QUERY;
		            } else if (chr === '#') {
		              url.fragment = '';
		              state = FRAGMENT;
		            }
		          } else {
		            buffer += percentEncode(chr, pathPercentEncodeSet);
		          } break;

		        case CANNOT_BE_A_BASE_URL_PATH:
		          if (chr === '?') {
		            url.query = '';
		            state = QUERY;
		          } else if (chr === '#') {
		            url.fragment = '';
		            state = FRAGMENT;
		          } else if (chr !== EOF) {
		            url.path[0] += percentEncode(chr, C0ControlPercentEncodeSet);
		          } break;

		        case QUERY:
		          if (!stateOverride && chr === '#') {
		            url.fragment = '';
		            state = FRAGMENT;
		          } else if (chr !== EOF) {
		            if (chr === "'" && url.isSpecial()) url.query += '%27';
		            else if (chr === '#') url.query += '%23';
		            else url.query += percentEncode(chr, C0ControlPercentEncodeSet);
		          } break;

		        case FRAGMENT:
		          if (chr !== EOF) url.fragment += percentEncode(chr, fragmentPercentEncodeSet);
		          break;
		      }

		      pointer++;
		    }
		  },
		  // https://url.spec.whatwg.org/#host-parsing
		  parseHost: function (input) {
		    var result, codePoints, index;
		    if (charAt(input, 0) === '[') {
		      if (charAt(input, input.length - 1) !== ']') return INVALID_HOST;
		      result = parseIPv6(stringSlice(input, 1, -1));
		      if (!result) return INVALID_HOST;
		      this.host = result;
		    // opaque host
		    } else if (!this.isSpecial()) {
		      if (exec(FORBIDDEN_HOST_CODE_POINT_EXCLUDING_PERCENT, input)) return INVALID_HOST;
		      result = '';
		      codePoints = arrayFrom(input);
		      for (index = 0; index < codePoints.length; index++) {
		        result += percentEncode(codePoints[index], C0ControlPercentEncodeSet);
		      }
		      this.host = result;
		    } else {
		      input = toASCII(input);
		      if (exec(FORBIDDEN_HOST_CODE_POINT, input)) return INVALID_HOST;
		      result = parseIPv4(input);
		      if (result === null) return INVALID_HOST;
		      this.host = result;
		    }
		  },
		  // https://url.spec.whatwg.org/#cannot-have-a-username-password-port
		  cannotHaveUsernamePasswordPort: function () {
		    return !this.host || this.cannotBeABaseURL || this.scheme === 'file';
		  },
		  // https://url.spec.whatwg.org/#include-credentials
		  includesCredentials: function () {
		    return this.username !== '' || this.password !== '';
		  },
		  // https://url.spec.whatwg.org/#is-special
		  isSpecial: function () {
		    return hasOwn(specialSchemes, this.scheme);
		  },
		  // https://url.spec.whatwg.org/#shorten-a-urls-path
		  shortenPath: function () {
		    var path = this.path;
		    var pathSize = path.length;
		    if (pathSize && (this.scheme !== 'file' || pathSize !== 1 || !isWindowsDriveLetter(path[0], true))) {
		      path.length--;
		    }
		  },
		  // https://url.spec.whatwg.org/#concept-url-serializer
		  serialize: function () {
		    var url = this;
		    var scheme = url.scheme;
		    var username = url.username;
		    var password = url.password;
		    var host = url.host;
		    var port = url.port;
		    var path = url.path;
		    var query = url.query;
		    var fragment = url.fragment;
		    var output = scheme + ':';
		    if (host !== null) {
		      output += '//';
		      if (url.includesCredentials()) {
		        output += username + (password ? ':' + password : '') + '@';
		      }
		      output += serializeHost(host);
		      if (port !== null) output += ':' + port;
		    } else if (scheme === 'file') output += '//';
		    output += url.cannotBeABaseURL ? path[0] : path.length ? '/' + join(path, '/') : '';
		    if (query !== null) output += '?' + query;
		    if (fragment !== null) output += '#' + fragment;
		    return output;
		  },
		  // https://url.spec.whatwg.org/#dom-url-href
		  setHref: function (href) {
		    var failure = this.parse(href);
		    if (failure) throw new TypeError(failure);
		    this.searchParams.update();
		  },
		  // https://url.spec.whatwg.org/#dom-url-origin
		  getOrigin: function () {
		    var scheme = this.scheme;
		    var port = this.port;
		    if (scheme === 'blob') try {
		      return new URLConstructor(scheme.path[0]).origin;
		    } catch (error) {
		      return 'null';
		    }
		    if (scheme === 'file' || !this.isSpecial()) return 'null';
		    return scheme + '://' + serializeHost(this.host) + (port !== null ? ':' + port : '');
		  },
		  // https://url.spec.whatwg.org/#dom-url-protocol
		  getProtocol: function () {
		    return this.scheme + ':';
		  },
		  setProtocol: function (protocol) {
		    this.parse($toString(protocol) + ':', SCHEME_START);
		  },
		  // https://url.spec.whatwg.org/#dom-url-username
		  getUsername: function () {
		    return this.username;
		  },
		  setUsername: function (username) {
		    var codePoints = arrayFrom($toString(username));
		    if (this.cannotHaveUsernamePasswordPort()) return;
		    this.username = '';
		    for (var i = 0; i < codePoints.length; i++) {
		      this.username += percentEncode(codePoints[i], userinfoPercentEncodeSet);
		    }
		  },
		  // https://url.spec.whatwg.org/#dom-url-password
		  getPassword: function () {
		    return this.password;
		  },
		  setPassword: function (password) {
		    var codePoints = arrayFrom($toString(password));
		    if (this.cannotHaveUsernamePasswordPort()) return;
		    this.password = '';
		    for (var i = 0; i < codePoints.length; i++) {
		      this.password += percentEncode(codePoints[i], userinfoPercentEncodeSet);
		    }
		  },
		  // https://url.spec.whatwg.org/#dom-url-host
		  getHost: function () {
		    var host = this.host;
		    var port = this.port;
		    return host === null ? ''
		      : port === null ? serializeHost(host)
		      : serializeHost(host) + ':' + port;
		  },
		  setHost: function (host) {
		    if (this.cannotBeABaseURL) return;
		    this.parse(host, HOST);
		  },
		  // https://url.spec.whatwg.org/#dom-url-hostname
		  getHostname: function () {
		    var host = this.host;
		    return host === null ? '' : serializeHost(host);
		  },
		  setHostname: function (hostname) {
		    if (this.cannotBeABaseURL) return;
		    this.parse(hostname, HOSTNAME);
		  },
		  // https://url.spec.whatwg.org/#dom-url-port
		  getPort: function () {
		    var port = this.port;
		    return port === null ? '' : $toString(port);
		  },
		  setPort: function (port) {
		    if (this.cannotHaveUsernamePasswordPort()) return;
		    port = $toString(port);
		    if (port === '') this.port = null;
		    else this.parse(port, PORT);
		  },
		  // https://url.spec.whatwg.org/#dom-url-pathname
		  getPathname: function () {
		    var path = this.path;
		    return this.cannotBeABaseURL ? path[0] : path.length ? '/' + join(path, '/') : '';
		  },
		  setPathname: function (pathname) {
		    if (this.cannotBeABaseURL) return;
		    this.path = [];
		    this.parse(pathname, PATH_START);
		  },
		  // https://url.spec.whatwg.org/#dom-url-search
		  getSearch: function () {
		    var query = this.query;
		    return query ? '?' + query : '';
		  },
		  setSearch: function (search) {
		    search = $toString(search);
		    if (search === '') {
		      this.query = null;
		    } else {
		      if (charAt(search, 0) === '?') search = stringSlice(search, 1);
		      this.query = '';
		      this.parse(search, QUERY);
		    }
		    this.searchParams.update();
		  },
		  // https://url.spec.whatwg.org/#dom-url-searchparams
		  getSearchParams: function () {
		    return this.searchParams.facade;
		  },
		  // https://url.spec.whatwg.org/#dom-url-hash
		  getHash: function () {
		    var fragment = this.fragment;
		    return fragment ? '#' + fragment : '';
		  },
		  setHash: function (hash) {
		    hash = $toString(hash);
		    if (hash === '') {
		      this.fragment = null;
		      return;
		    }
		    if (charAt(hash, 0) === '#') hash = stringSlice(hash, 1);
		    this.fragment = '';
		    this.parse(hash, FRAGMENT);
		  },
		  update: function () {
		    this.query = this.searchParams.serialize() || null;
		  }
		};

		// `URL` constructor
		// https://url.spec.whatwg.org/#url-class
		var URLConstructor = function URL(url /* , base */) {
		  var that = anInstance(this, URLPrototype);
		  var base = validateArgumentsLength(arguments.length, 1) > 1 ? arguments[1] : undefined;
		  var state = setInternalState(that, new URLState(url, false, base));
		  if (!DESCRIPTORS) {
		    that.href = state.serialize();
		    that.origin = state.getOrigin();
		    that.protocol = state.getProtocol();
		    that.username = state.getUsername();
		    that.password = state.getPassword();
		    that.host = state.getHost();
		    that.hostname = state.getHostname();
		    that.port = state.getPort();
		    that.pathname = state.getPathname();
		    that.search = state.getSearch();
		    that.searchParams = state.getSearchParams();
		    that.hash = state.getHash();
		  }
		};

		var URLPrototype = URLConstructor.prototype;

		var accessorDescriptor = function (getter, setter) {
		  return {
		    get: function () {
		      return getInternalURLState(this)[getter]();
		    },
		    set: setter && function (value) {
		      return getInternalURLState(this)[setter](value);
		    },
		    configurable: true,
		    enumerable: true
		  };
		};

		if (DESCRIPTORS) {
		  // `URL.prototype.href` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-href
		  defineBuiltInAccessor(URLPrototype, 'href', accessorDescriptor('serialize', 'setHref'));
		  // `URL.prototype.origin` getter
		  // https://url.spec.whatwg.org/#dom-url-origin
		  defineBuiltInAccessor(URLPrototype, 'origin', accessorDescriptor('getOrigin'));
		  // `URL.prototype.protocol` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-protocol
		  defineBuiltInAccessor(URLPrototype, 'protocol', accessorDescriptor('getProtocol', 'setProtocol'));
		  // `URL.prototype.username` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-username
		  defineBuiltInAccessor(URLPrototype, 'username', accessorDescriptor('getUsername', 'setUsername'));
		  // `URL.prototype.password` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-password
		  defineBuiltInAccessor(URLPrototype, 'password', accessorDescriptor('getPassword', 'setPassword'));
		  // `URL.prototype.host` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-host
		  defineBuiltInAccessor(URLPrototype, 'host', accessorDescriptor('getHost', 'setHost'));
		  // `URL.prototype.hostname` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-hostname
		  defineBuiltInAccessor(URLPrototype, 'hostname', accessorDescriptor('getHostname', 'setHostname'));
		  // `URL.prototype.port` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-port
		  defineBuiltInAccessor(URLPrototype, 'port', accessorDescriptor('getPort', 'setPort'));
		  // `URL.prototype.pathname` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-pathname
		  defineBuiltInAccessor(URLPrototype, 'pathname', accessorDescriptor('getPathname', 'setPathname'));
		  // `URL.prototype.search` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-search
		  defineBuiltInAccessor(URLPrototype, 'search', accessorDescriptor('getSearch', 'setSearch'));
		  // `URL.prototype.searchParams` getter
		  // https://url.spec.whatwg.org/#dom-url-searchparams
		  defineBuiltInAccessor(URLPrototype, 'searchParams', accessorDescriptor('getSearchParams'));
		  // `URL.prototype.hash` accessors pair
		  // https://url.spec.whatwg.org/#dom-url-hash
		  defineBuiltInAccessor(URLPrototype, 'hash', accessorDescriptor('getHash', 'setHash'));
		}

		// `URL.prototype.toJSON` method
		// https://url.spec.whatwg.org/#dom-url-tojson
		defineBuiltIn(URLPrototype, 'toJSON', function toJSON() {
		  return getInternalURLState(this).serialize();
		}, { enumerable: true });

		// `URL.prototype.toString` method
		// https://url.spec.whatwg.org/#URL-stringification-behavior
		defineBuiltIn(URLPrototype, 'toString', function toString() {
		  return getInternalURLState(this).serialize();
		}, { enumerable: true });

		if (NativeURL) {
		  var nativeCreateObjectURL = NativeURL.createObjectURL;
		  var nativeRevokeObjectURL = NativeURL.revokeObjectURL;
		  // `URL.createObjectURL` method
		  // https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL
		  if (nativeCreateObjectURL) defineBuiltIn(URLConstructor, 'createObjectURL', bind(nativeCreateObjectURL, NativeURL));
		  // `URL.revokeObjectURL` method
		  // https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL
		  if (nativeRevokeObjectURL) defineBuiltIn(URLConstructor, 'revokeObjectURL', bind(nativeRevokeObjectURL, NativeURL));
		}

		setToStringTag(URLConstructor, 'URL');

		$({ global: true, constructor: true, forced: !USE_NATIVE_URL, sham: !DESCRIPTORS }, {
		  URL: URLConstructor
		});
		return web_url_constructor;
	}

	var hasRequiredWeb_url;

	function requireWeb_url () {
		if (hasRequiredWeb_url) return web_url;
		hasRequiredWeb_url = 1;
		// TODO: Remove this module from `core-js@4` since it's replaced to module below
		requireWeb_url_constructor();
		return web_url;
	}

	requireWeb_url();

	var web_url_toJson = {};

	var hasRequiredWeb_url_toJson;

	function requireWeb_url_toJson () {
		if (hasRequiredWeb_url_toJson) return web_url_toJson;
		hasRequiredWeb_url_toJson = 1;
		var $ = require_export();
		var call = requireFunctionCall();

		// `URL.prototype.toJSON` method
		// https://url.spec.whatwg.org/#dom-url-tojson
		$({ target: 'URL', proto: true, enumerable: true }, {
		  toJSON: function toJSON() {
		    return call(URL.prototype.toString, this);
		  }
		});
		return web_url_toJson;
	}

	requireWeb_url_toJson();

	var web_urlSearchParams = {};

	var hasRequiredWeb_urlSearchParams;

	function requireWeb_urlSearchParams () {
		if (hasRequiredWeb_urlSearchParams) return web_urlSearchParams;
		hasRequiredWeb_urlSearchParams = 1;
		// TODO: Remove this module from `core-js@4` since it's replaced to module below
		requireWeb_urlSearchParams_constructor();
		return web_urlSearchParams;
	}

	requireWeb_urlSearchParams();

	const GLOBAL_PREFIX = "[GT2]";

	/**
	 * Logging class for the script.
	 */
	class Logger {
	  constructor() {
	    let originPrefix = null;
	    for (var _len = arguments.length, origin = new Array(_len), _key = 0; _key < _len; _key++) {
	      origin[_key] = arguments[_key];
	    }
	    if (origin.length) originPrefix = "".concat(origin.join("/"), ":");
	    this.prefixes = [GLOBAL_PREFIX, originPrefix].filter(e => e);
	  }

	  /**
	   * Logs a message with the debug level.
	   * @param msg the message to log
	   */
	  debug() {
	    for (var _len2 = arguments.length, msg = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
	      msg[_key2] = arguments[_key2];
	    }
	    console.debug(...this.prefixes, ...msg);
	  }

	  /**
	   * Logs a message with the info level.
	   * @param msg the message to log
	   */
	  info() {
	    for (var _len3 = arguments.length, msg = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
	      msg[_key3] = arguments[_key3];
	    }
	    console.info(...this.prefixes, ...msg);
	  }

	  /**
	   * Logs a message with the warn level.
	   * @param msg the message to log
	   */
	  warn() {
	    for (var _len4 = arguments.length, msg = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
	      msg[_key4] = arguments[_key4];
	    }
	    console.warn(...this.prefixes, ...msg);
	  }

	  /**
	   * Logs a message with the error level.
	   * @param msg the message to log
	   */
	  error() {
	    for (var _len5 = arguments.length, msg = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
	      msg[_key5] = arguments[_key5];
	    }
	    console.error(...this.prefixes, ...msg);
	  }
	}

	/**
	 * "Singleton" of the logger, used for general purposes.
	 */
	const globalLogger = new Logger();

	function _defineProperty(e, r, t) {
	  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
	    value: t,
	    enumerable: true,
	    configurable: true,
	    writable: true
	  }) : e[r] = t, e;
	}
	function ownKeys(e, r) {
	  var t = Object.keys(e);
	  if (Object.getOwnPropertySymbols) {
	    var o = Object.getOwnPropertySymbols(e);
	    r && (o = o.filter(function (r) {
	      return Object.getOwnPropertyDescriptor(e, r).enumerable;
	    })), t.push.apply(t, o);
	  }
	  return t;
	}
	function _objectSpread2(e) {
	  for (var r = 1; r < arguments.length; r++) {
	    var t = null != arguments[r] ? arguments[r] : {};
	    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
	      _defineProperty(e, r, t[r]);
	    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
	      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
	    });
	  }
	  return e;
	}
	function _toPrimitive(t, r) {
	  if ("object" != typeof t || !t) return t;
	  var e = t[Symbol.toPrimitive];
	  if (void 0 !== e) {
	    var i = e.call(t, r);
	    if ("object" != typeof i) return i;
	    throw new TypeError("@@toPrimitive must return a primitive value.");
	  }
	  return ("string" === r ? String : Number)(t);
	}
	function _toPropertyKey(t) {
	  var i = _toPrimitive(t, "string");
	  return "symbol" == typeof i ? i : i + "";
	}

	var es_array_includes = {};

	var hasRequiredEs_array_includes;

	function requireEs_array_includes () {
		if (hasRequiredEs_array_includes) return es_array_includes;
		hasRequiredEs_array_includes = 1;
		var $ = require_export();
		var $includes = requireArrayIncludes().includes;
		var fails = requireFails();
		var addToUnscopables = requireAddToUnscopables();

		// FF99+ bug
		var BROKEN_ON_SPARSE = fails(function () {
		  // eslint-disable-next-line es/no-array-prototype-includes -- detection
		  return !Array(1).includes();
		});

		// `Array.prototype.includes` method
		// https://tc39.es/ecma262/#sec-array.prototype.includes
		$({ target: 'Array', proto: true, forced: BROKEN_ON_SPARSE }, {
		  includes: function includes(el /* , fromIndex = 0 */) {
		    return $includes(this, el, arguments.length > 1 ? arguments[1] : undefined);
		  }
		});

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables('includes');
		return es_array_includes;
	}

	requireEs_array_includes();

	var es_array_push = {};

	var arraySetLength;
	var hasRequiredArraySetLength;

	function requireArraySetLength () {
		if (hasRequiredArraySetLength) return arraySetLength;
		hasRequiredArraySetLength = 1;
		var DESCRIPTORS = requireDescriptors();
		var isArray = requireIsArray();

		var $TypeError = TypeError;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Safari < 13 does not throw an error in this case
		var SILENT_ON_NON_WRITABLE_LENGTH_SET = DESCRIPTORS && !function () {
		  // makes no sense without proper strict mode support
		  if (this !== undefined) return true;
		  try {
		    // eslint-disable-next-line es/no-object-defineproperty -- safe
		    Object.defineProperty([], 'length', { writable: false }).length = 1;
		  } catch (error) {
		    return error instanceof TypeError;
		  }
		}();

		arraySetLength = SILENT_ON_NON_WRITABLE_LENGTH_SET ? function (O, length) {
		  if (isArray(O) && !getOwnPropertyDescriptor(O, 'length').writable) {
		    throw new $TypeError('Cannot set read only .length');
		  } return O.length = length;
		} : function (O, length) {
		  return O.length = length;
		};
		return arraySetLength;
	}

	var doesNotExceedSafeInteger;
	var hasRequiredDoesNotExceedSafeInteger;

	function requireDoesNotExceedSafeInteger () {
		if (hasRequiredDoesNotExceedSafeInteger) return doesNotExceedSafeInteger;
		hasRequiredDoesNotExceedSafeInteger = 1;
		var $TypeError = TypeError;
		var MAX_SAFE_INTEGER = 0x1FFFFFFFFFFFFF; // 2 ** 53 - 1 == 9007199254740991

		doesNotExceedSafeInteger = function (it) {
		  if (it > MAX_SAFE_INTEGER) throw $TypeError('Maximum allowed index exceeded');
		  return it;
		};
		return doesNotExceedSafeInteger;
	}

	var hasRequiredEs_array_push;

	function requireEs_array_push () {
		if (hasRequiredEs_array_push) return es_array_push;
		hasRequiredEs_array_push = 1;
		var $ = require_export();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var setArrayLength = requireArraySetLength();
		var doesNotExceedSafeInteger = requireDoesNotExceedSafeInteger();
		var fails = requireFails();

		var INCORRECT_TO_LENGTH = fails(function () {
		  return [].push.call({ length: 0x100000000 }, 1) !== 4294967297;
		});

		// V8 <= 121 and Safari <= 15.4; FF < 23 throws InternalError
		// https://bugs.chromium.org/p/v8/issues/detail?id=12681
		var properErrorOnNonWritableLength = function () {
		  try {
		    // eslint-disable-next-line es/no-object-defineproperty -- safe
		    Object.defineProperty([], 'length', { writable: false }).push();
		  } catch (error) {
		    return error instanceof TypeError;
		  }
		};

		var FORCED = INCORRECT_TO_LENGTH || !properErrorOnNonWritableLength();

		// `Array.prototype.push` method
		// https://tc39.es/ecma262/#sec-array.prototype.push
		$({ target: 'Array', proto: true, arity: 1, forced: FORCED }, {
		  // eslint-disable-next-line no-unused-vars -- required for `.length`
		  push: function push(item) {
		    var O = toObject(this);
		    var len = lengthOfArrayLike(O);
		    var argCount = arguments.length;
		    doesNotExceedSafeInteger(len + argCount);
		    for (var i = 0; i < argCount; i++) {
		      O[len] = arguments[i];
		      len++;
		    }
		    setArrayLength(O, len);
		    return len;
		  }
		});
		return es_array_push;
	}

	requireEs_array_push();

	var es_object_assign = {};

	var hasRequiredEs_object_assign;

	function requireEs_object_assign () {
		if (hasRequiredEs_object_assign) return es_object_assign;
		hasRequiredEs_object_assign = 1;
		var $ = require_export();
		var assign = requireObjectAssign();

		// `Object.assign` method
		// https://tc39.es/ecma262/#sec-object.assign
		// eslint-disable-next-line es/no-object-assign -- required for testing
		$({ target: 'Object', stat: true, arity: 2, forced: Object.assign !== assign }, {
		  assign: assign
		});
		return es_object_assign;
	}

	requireEs_object_assign();

	var es_string_includes = {};

	var isRegexp;
	var hasRequiredIsRegexp;

	function requireIsRegexp () {
		if (hasRequiredIsRegexp) return isRegexp;
		hasRequiredIsRegexp = 1;
		var isObject = requireIsObject();
		var classof = requireClassofRaw();
		var wellKnownSymbol = requireWellKnownSymbol();

		var MATCH = wellKnownSymbol('match');

		// `IsRegExp` abstract operation
		// https://tc39.es/ecma262/#sec-isregexp
		isRegexp = function (it) {
		  var isRegExp;
		  return isObject(it) && ((isRegExp = it[MATCH]) !== undefined ? !!isRegExp : classof(it) === 'RegExp');
		};
		return isRegexp;
	}

	var notARegexp;
	var hasRequiredNotARegexp;

	function requireNotARegexp () {
		if (hasRequiredNotARegexp) return notARegexp;
		hasRequiredNotARegexp = 1;
		var isRegExp = requireIsRegexp();

		var $TypeError = TypeError;

		notARegexp = function (it) {
		  if (isRegExp(it)) {
		    throw new $TypeError("The method doesn't accept regular expressions");
		  } return it;
		};
		return notARegexp;
	}

	var correctIsRegexpLogic;
	var hasRequiredCorrectIsRegexpLogic;

	function requireCorrectIsRegexpLogic () {
		if (hasRequiredCorrectIsRegexpLogic) return correctIsRegexpLogic;
		hasRequiredCorrectIsRegexpLogic = 1;
		var wellKnownSymbol = requireWellKnownSymbol();

		var MATCH = wellKnownSymbol('match');

		correctIsRegexpLogic = function (METHOD_NAME) {
		  var regexp = /./;
		  try {
		    '/./'[METHOD_NAME](regexp);
		  } catch (error1) {
		    try {
		      regexp[MATCH] = false;
		      return '/./'[METHOD_NAME](regexp);
		    } catch (error2) { /* empty */ }
		  } return false;
		};
		return correctIsRegexpLogic;
	}

	var hasRequiredEs_string_includes;

	function requireEs_string_includes () {
		if (hasRequiredEs_string_includes) return es_string_includes;
		hasRequiredEs_string_includes = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThis();
		var notARegExp = requireNotARegexp();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var toString = requireToString();
		var correctIsRegExpLogic = requireCorrectIsRegexpLogic();

		var stringIndexOf = uncurryThis(''.indexOf);

		// `String.prototype.includes` method
		// https://tc39.es/ecma262/#sec-string.prototype.includes
		$({ target: 'String', proto: true, forced: !correctIsRegExpLogic('includes') }, {
		  includes: function includes(searchString /* , position = 0 */) {
		    return !!~stringIndexOf(
		      toString(requireObjectCoercible(this)),
		      toString(notARegExp(searchString)),
		      arguments.length > 1 ? arguments[1] : undefined
		    );
		  }
		});
		return es_string_includes;
	}

	requireEs_string_includes();

	var es_string_startsWith = {};

	var hasRequiredEs_string_startsWith;

	function requireEs_string_startsWith () {
		if (hasRequiredEs_string_startsWith) return es_string_startsWith;
		hasRequiredEs_string_startsWith = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThisClause();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var toLength = requireToLength();
		var toString = requireToString();
		var notARegExp = requireNotARegexp();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var correctIsRegExpLogic = requireCorrectIsRegexpLogic();
		var IS_PURE = requireIsPure();

		var stringSlice = uncurryThis(''.slice);
		var min = Math.min;

		var CORRECT_IS_REGEXP_LOGIC = correctIsRegExpLogic('startsWith');
		// https://github.com/zloirock/core-js/pull/702
		var MDN_POLYFILL_BUG = !IS_PURE && !CORRECT_IS_REGEXP_LOGIC && !!function () {
		  var descriptor = getOwnPropertyDescriptor(String.prototype, 'startsWith');
		  return descriptor && !descriptor.writable;
		}();

		// `String.prototype.startsWith` method
		// https://tc39.es/ecma262/#sec-string.prototype.startswith
		$({ target: 'String', proto: true, forced: !MDN_POLYFILL_BUG && !CORRECT_IS_REGEXP_LOGIC }, {
		  startsWith: function startsWith(searchString /* , position = 0 */) {
		    var that = toString(requireObjectCoercible(this));
		    notARegExp(searchString);
		    var index = toLength(min(arguments.length > 1 ? arguments[1] : undefined, that.length));
		    var search = toString(searchString);
		    return stringSlice(that, index, index + search.length) === search;
		  }
		});
		return es_string_startsWith;
	}

	requireEs_string_startsWith();

	var esnext_iterator_filter = {};

	var es_iterator_filter = {};

	var iteratorCloseAll;
	var hasRequiredIteratorCloseAll;

	function requireIteratorCloseAll () {
		if (hasRequiredIteratorCloseAll) return iteratorCloseAll;
		hasRequiredIteratorCloseAll = 1;
		var iteratorClose = requireIteratorClose();

		iteratorCloseAll = function (iters, kind, value) {
		  for (var i = iters.length - 1; i >= 0; i--) {
		    if (iters[i] === undefined) continue;
		    try {
		      value = iteratorClose(iters[i].iterator, kind, value);
		    } catch (error) {
		      kind = 'throw';
		      value = error;
		    }
		  }
		  if (kind === 'throw') throw value;
		  return value;
		};
		return iteratorCloseAll;
	}

	var iteratorCreateProxy;
	var hasRequiredIteratorCreateProxy;

	function requireIteratorCreateProxy () {
		if (hasRequiredIteratorCreateProxy) return iteratorCreateProxy;
		hasRequiredIteratorCreateProxy = 1;
		var call = requireFunctionCall();
		var create = requireObjectCreate();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var defineBuiltIns = requireDefineBuiltIns();
		var wellKnownSymbol = requireWellKnownSymbol();
		var InternalStateModule = requireInternalState();
		var getMethod = requireGetMethod();
		var IteratorPrototype = requireIteratorsCore().IteratorPrototype;
		var createIterResultObject = requireCreateIterResultObject();
		var iteratorClose = requireIteratorClose();
		var iteratorCloseAll = requireIteratorCloseAll();

		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var ITERATOR_HELPER = 'IteratorHelper';
		var WRAP_FOR_VALID_ITERATOR = 'WrapForValidIterator';
		var NORMAL = 'normal';
		var THROW = 'throw';
		var setInternalState = InternalStateModule.set;

		var createIteratorProxyPrototype = function (IS_ITERATOR) {
		  var getInternalState = InternalStateModule.getterFor(IS_ITERATOR ? WRAP_FOR_VALID_ITERATOR : ITERATOR_HELPER);

		  return defineBuiltIns(create(IteratorPrototype), {
		    next: function next() {
		      var state = getInternalState(this);
		      // for simplification:
		      //   for `%WrapForValidIteratorPrototype%.next` or with `state.returnHandlerResult` our `nextHandler` returns `IterResultObject`
		      //   for `%IteratorHelperPrototype%.next` - just a value
		      if (IS_ITERATOR) return state.nextHandler();
		      if (state.done) return createIterResultObject(undefined, true);
		      try {
		        var result = state.nextHandler();
		        return state.returnHandlerResult ? result : createIterResultObject(result, state.done);
		      } catch (error) {
		        state.done = true;
		        throw error;
		      }
		    },
		    'return': function () {
		      var state = getInternalState(this);
		      var iterator = state.iterator;
		      state.done = true;
		      if (IS_ITERATOR) {
		        var returnMethod = getMethod(iterator, 'return');
		        return returnMethod ? call(returnMethod, iterator) : createIterResultObject(undefined, true);
		      }
		      if (state.inner) try {
		        iteratorClose(state.inner.iterator, NORMAL);
		      } catch (error) {
		        return iteratorClose(iterator, THROW, error);
		      }
		      if (state.openIters) try {
		        iteratorCloseAll(state.openIters, NORMAL);
		      } catch (error) {
		        return iteratorClose(iterator, THROW, error);
		      }
		      if (iterator) iteratorClose(iterator, NORMAL);
		      return createIterResultObject(undefined, true);
		    }
		  });
		};

		var WrapForValidIteratorPrototype = createIteratorProxyPrototype(true);
		var IteratorHelperPrototype = createIteratorProxyPrototype(false);

		createNonEnumerableProperty(IteratorHelperPrototype, TO_STRING_TAG, 'Iterator Helper');

		iteratorCreateProxy = function (nextHandler, IS_ITERATOR, RETURN_HANDLER_RESULT) {
		  var IteratorProxy = function Iterator(record, state) {
		    if (state) {
		      state.iterator = record.iterator;
		      state.next = record.next;
		    } else state = record;
		    state.type = IS_ITERATOR ? WRAP_FOR_VALID_ITERATOR : ITERATOR_HELPER;
		    state.returnHandlerResult = !!RETURN_HANDLER_RESULT;
		    state.nextHandler = nextHandler;
		    state.counter = 0;
		    state.done = false;
		    setInternalState(this, state);
		  };

		  IteratorProxy.prototype = IS_ITERATOR ? WrapForValidIteratorPrototype : IteratorHelperPrototype;

		  return IteratorProxy;
		};
		return iteratorCreateProxy;
	}

	var iteratorHelperThrowsOnInvalidIterator;
	var hasRequiredIteratorHelperThrowsOnInvalidIterator;

	function requireIteratorHelperThrowsOnInvalidIterator () {
		if (hasRequiredIteratorHelperThrowsOnInvalidIterator) return iteratorHelperThrowsOnInvalidIterator;
		hasRequiredIteratorHelperThrowsOnInvalidIterator = 1;
		// Should throw an error on invalid iterator
		// https://issues.chromium.org/issues/336839115
		iteratorHelperThrowsOnInvalidIterator = function (methodName, argument) {
		  // eslint-disable-next-line es/no-iterator -- required for testing
		  var method = typeof Iterator == 'function' && Iterator.prototype[methodName];
		  if (method) try {
		    method.call({ next: null }, argument).next();
		  } catch (error) {
		    return true;
		  }
		};
		return iteratorHelperThrowsOnInvalidIterator;
	}

	var hasRequiredEs_iterator_filter;

	function requireEs_iterator_filter () {
		if (hasRequiredEs_iterator_filter) return es_iterator_filter;
		hasRequiredEs_iterator_filter = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var createIteratorProxy = requireIteratorCreateProxy();
		var callWithSafeIterationClosing = requireCallWithSafeIterationClosing();
		var IS_PURE = requireIsPure();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperThrowsOnInvalidIterator = requireIteratorHelperThrowsOnInvalidIterator();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();

		var FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR = !IS_PURE && !iteratorHelperThrowsOnInvalidIterator('filter', function () { /* empty */ });
		var filterWithoutClosingOnEarlyError = !IS_PURE && !FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR
		  && iteratorHelperWithoutClosingOnEarlyError('filter', TypeError);

		var FORCED = IS_PURE || FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR || filterWithoutClosingOnEarlyError;

		var IteratorProxy = createIteratorProxy(function () {
		  var iterator = this.iterator;
		  var predicate = this.predicate;
		  var next = this.next;
		  var result, done, value;
		  while (true) {
		    result = anObject(call(next, iterator));
		    done = this.done = !!result.done;
		    if (done) return;
		    value = result.value;
		    if (callWithSafeIterationClosing(iterator, predicate, [value, this.counter++], true)) return value;
		  }
		});

		// `Iterator.prototype.filter` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.filter
		$({ target: 'Iterator', proto: true, real: true, forced: FORCED }, {
		  filter: function filter(predicate) {
		    anObject(this);
		    try {
		      aCallable(predicate);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (filterWithoutClosingOnEarlyError) return call(filterWithoutClosingOnEarlyError, this, predicate);

		    return new IteratorProxy(getIteratorDirect(this), {
		      predicate: predicate
		    });
		  }
		});
		return es_iterator_filter;
	}

	var hasRequiredEsnext_iterator_filter;

	function requireEsnext_iterator_filter () {
		if (hasRequiredEsnext_iterator_filter) return esnext_iterator_filter;
		hasRequiredEsnext_iterator_filter = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_filter();
		return esnext_iterator_filter;
	}

	requireEsnext_iterator_filter();

	var es_regexp_constructor = {};

	var proxyAccessor;
	var hasRequiredProxyAccessor;

	function requireProxyAccessor () {
		if (hasRequiredProxyAccessor) return proxyAccessor;
		hasRequiredProxyAccessor = 1;
		var defineProperty = requireObjectDefineProperty().f;

		proxyAccessor = function (Target, Source, key) {
		  key in Target || defineProperty(Target, key, {
		    configurable: true,
		    get: function () { return Source[key]; },
		    set: function (it) { Source[key] = it; }
		  });
		};
		return proxyAccessor;
	}

	var setSpecies;
	var hasRequiredSetSpecies;

	function requireSetSpecies () {
		if (hasRequiredSetSpecies) return setSpecies;
		hasRequiredSetSpecies = 1;
		var getBuiltIn = requireGetBuiltIn();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var wellKnownSymbol = requireWellKnownSymbol();
		var DESCRIPTORS = requireDescriptors();

		var SPECIES = wellKnownSymbol('species');

		setSpecies = function (CONSTRUCTOR_NAME) {
		  var Constructor = getBuiltIn(CONSTRUCTOR_NAME);

		  if (DESCRIPTORS && Constructor && !Constructor[SPECIES]) {
		    defineBuiltInAccessor(Constructor, SPECIES, {
		      configurable: true,
		      get: function () { return this; }
		    });
		  }
		};
		return setSpecies;
	}

	var hasRequiredEs_regexp_constructor;

	function requireEs_regexp_constructor () {
		if (hasRequiredEs_regexp_constructor) return es_regexp_constructor;
		hasRequiredEs_regexp_constructor = 1;
		var DESCRIPTORS = requireDescriptors();
		var globalThis = requireGlobalThis();
		var uncurryThis = requireFunctionUncurryThis();
		var isForced = requireIsForced();
		var inheritIfRequired = requireInheritIfRequired();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var create = requireObjectCreate();
		var getOwnPropertyNames = requireObjectGetOwnPropertyNames().f;
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var isRegExp = requireIsRegexp();
		var toString = requireToString();
		var getRegExpFlags = requireRegexpGetFlags();
		var stickyHelpers = requireRegexpStickyHelpers();
		var proxyAccessor = requireProxyAccessor();
		var defineBuiltIn = requireDefineBuiltIn();
		var fails = requireFails();
		var hasOwn = requireHasOwnProperty();
		var enforceInternalState = requireInternalState().enforce;
		var setSpecies = requireSetSpecies();
		var wellKnownSymbol = requireWellKnownSymbol();
		var UNSUPPORTED_DOT_ALL = requireRegexpUnsupportedDotAll();
		var UNSUPPORTED_NCG = requireRegexpUnsupportedNcg();

		var MATCH = wellKnownSymbol('match');
		var NativeRegExp = globalThis.RegExp;
		var RegExpPrototype = NativeRegExp.prototype;
		var SyntaxError = globalThis.SyntaxError;
		var exec = uncurryThis(RegExpPrototype.exec);
		var charAt = uncurryThis(''.charAt);
		var replace = uncurryThis(''.replace);
		var stringIndexOf = uncurryThis(''.indexOf);
		var stringSlice = uncurryThis(''.slice);
		// TODO: Use only proper RegExpIdentifierName
		var IS_NCG = /^\?<[^\s\d!#%&*+<=>@^][^\s!#%&*+<=>@^]*>/;
		var re1 = /a/g;
		var re2 = /a/g;

		// "new" should create a new object, old webkit bug
		var CORRECT_NEW = new NativeRegExp(re1) !== re1;

		var MISSED_STICKY = stickyHelpers.MISSED_STICKY;
		var UNSUPPORTED_Y = stickyHelpers.UNSUPPORTED_Y;

		var BASE_FORCED = DESCRIPTORS &&
		  (!CORRECT_NEW || MISSED_STICKY || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG || fails(function () {
		    re2[MATCH] = false;
		    // RegExp constructor can alter flags and IsRegExp works correct with @@match
		    // eslint-disable-next-line sonarjs/inconsistent-function-call -- required for testing
		    return NativeRegExp(re1) !== re1 || NativeRegExp(re2) === re2 || String(NativeRegExp(re1, 'i')) !== '/a/i';
		  }));

		var handleDotAll = function (string) {
		  var length = string.length;
		  var index = 0;
		  var result = '';
		  var brackets = false;
		  var chr;
		  for (; index <= length; index++) {
		    chr = charAt(string, index);
		    if (chr === '\\') {
		      result += chr + charAt(string, ++index);
		      continue;
		    }
		    if (!brackets && chr === '.') {
		      result += '[\\s\\S]';
		    } else {
		      if (chr === '[') {
		        brackets = true;
		      } else if (chr === ']') {
		        brackets = false;
		      } result += chr;
		    }
		  } return result;
		};

		var handleNCG = function (string) {
		  var length = string.length;
		  var index = 0;
		  var result = '';
		  var named = [];
		  var names = create(null);
		  var brackets = false;
		  var ncg = false;
		  var groupid = 0;
		  var groupname = '';
		  var chr;
		  for (; index <= length; index++) {
		    chr = charAt(string, index);
		    if (chr === '\\') {
		      chr += charAt(string, ++index);
		    } else if (chr === ']') {
		      brackets = false;
		    } else if (!brackets) switch (true) {
		      case chr === '[':
		        brackets = true;
		        break;
		      case chr === '(':
		        result += chr;
		        // ignore non-capturing groups
		        if (stringSlice(string, index + 1, index + 3) === '?:') {
		          continue;
		        }
		        if (exec(IS_NCG, stringSlice(string, index + 1))) {
		          index += 2;
		          ncg = true;
		        }
		        groupid++;
		        continue;
		      case chr === '>' && ncg:
		        if (groupname === '' || hasOwn(names, groupname)) {
		          throw new SyntaxError('Invalid capture group name');
		        }
		        names[groupname] = true;
		        named[named.length] = [groupname, groupid];
		        ncg = false;
		        groupname = '';
		        continue;
		    }
		    if (ncg) groupname += chr;
		    else result += chr;
		  } return [result, named];
		};

		// `RegExp` constructor
		// https://tc39.es/ecma262/#sec-regexp-constructor
		if (isForced('RegExp', BASE_FORCED)) {
		  var RegExpWrapper = function RegExp(pattern, flags) {
		    var thisIsRegExp = isPrototypeOf(RegExpPrototype, this);
		    var patternIsRegExp = isRegExp(pattern);
		    var flagsAreUndefined = flags === undefined;
		    var groups = [];
		    var rawPattern = pattern;
		    var rawFlags, dotAll, sticky, handled, result, state;

		    if (!thisIsRegExp && patternIsRegExp && flagsAreUndefined && pattern.constructor === RegExpWrapper) {
		      return pattern;
		    }

		    if (patternIsRegExp || isPrototypeOf(RegExpPrototype, pattern)) {
		      pattern = pattern.source;
		      if (flagsAreUndefined) flags = getRegExpFlags(rawPattern);
		    }

		    pattern = pattern === undefined ? '' : toString(pattern);
		    flags = flags === undefined ? '' : toString(flags);
		    rawPattern = pattern;

		    if (UNSUPPORTED_DOT_ALL && 'dotAll' in re1) {
		      dotAll = !!flags && stringIndexOf(flags, 's') > -1;
		      if (dotAll) flags = replace(flags, /s/g, '');
		    }

		    rawFlags = flags;

		    if (MISSED_STICKY && 'sticky' in re1) {
		      sticky = !!flags && stringIndexOf(flags, 'y') > -1;
		      if (sticky && UNSUPPORTED_Y) flags = replace(flags, /y/g, '');
		    }

		    if (UNSUPPORTED_NCG) {
		      handled = handleNCG(pattern);
		      pattern = handled[0];
		      groups = handled[1];
		    }

		    result = inheritIfRequired(NativeRegExp(pattern, flags), thisIsRegExp ? this : RegExpPrototype, RegExpWrapper);

		    if (dotAll || sticky || groups.length) {
		      state = enforceInternalState(result);
		      if (dotAll) {
		        state.dotAll = true;
		        state.raw = RegExpWrapper(handleDotAll(pattern), rawFlags);
		      }
		      if (sticky) state.sticky = true;
		      if (groups.length) state.groups = groups;
		    }

		    if (pattern !== rawPattern) try {
		      // fails in old engines, but we have no alternatives for unsupported regex syntax
		      createNonEnumerableProperty(result, 'source', rawPattern === '' ? '(?:)' : rawPattern);
		    } catch (error) { /* empty */ }

		    return result;
		  };

		  for (var keys = getOwnPropertyNames(NativeRegExp), index = 0; keys.length > index;) {
		    proxyAccessor(RegExpWrapper, NativeRegExp, keys[index++]);
		  }

		  RegExpPrototype.constructor = RegExpWrapper;
		  RegExpWrapper.prototype = RegExpPrototype;
		  defineBuiltIn(globalThis, 'RegExp', RegExpWrapper, { constructor: true });
		}

		// https://tc39.es/ecma262/#sec-get-regexp-@@species
		setSpecies('RegExp');
		return es_regexp_constructor;
	}

	requireEs_regexp_constructor();

	var es_regexp_dotAll = {};

	var hasRequiredEs_regexp_dotAll;

	function requireEs_regexp_dotAll () {
		if (hasRequiredEs_regexp_dotAll) return es_regexp_dotAll;
		hasRequiredEs_regexp_dotAll = 1;
		var DESCRIPTORS = requireDescriptors();
		var UNSUPPORTED_DOT_ALL = requireRegexpUnsupportedDotAll();
		var classof = requireClassofRaw();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var getInternalState = requireInternalState().get;

		var RegExpPrototype = RegExp.prototype;
		var $TypeError = TypeError;

		// `RegExp.prototype.dotAll` getter
		// https://tc39.es/ecma262/#sec-get-regexp.prototype.dotall
		if (DESCRIPTORS && UNSUPPORTED_DOT_ALL) {
		  defineBuiltInAccessor(RegExpPrototype, 'dotAll', {
		    configurable: true,
		    get: function dotAll() {
		      if (this === RegExpPrototype) return;
		      // We can't use InternalStateModule.getterFor because
		      // we don't add metadata for regexps created by a literal.
		      if (classof(this) === 'RegExp') {
		        return !!getInternalState(this).dotAll;
		      }
		      throw new $TypeError('Incompatible receiver, RegExp required');
		    }
		  });
		}
		return es_regexp_dotAll;
	}

	requireEs_regexp_dotAll();

	var es_regexp_toString = {};

	var hasRequiredEs_regexp_toString;

	function requireEs_regexp_toString () {
		if (hasRequiredEs_regexp_toString) return es_regexp_toString;
		hasRequiredEs_regexp_toString = 1;
		var PROPER_FUNCTION_NAME = requireFunctionName().PROPER;
		var defineBuiltIn = requireDefineBuiltIn();
		var anObject = requireAnObject();
		var $toString = requireToString();
		var fails = requireFails();
		var getRegExpFlags = requireRegexpGetFlags();

		var TO_STRING = 'toString';
		var RegExpPrototype = RegExp.prototype;
		var nativeToString = RegExpPrototype[TO_STRING];

		var NOT_GENERIC = fails(function () { return nativeToString.call({ source: 'a', flags: 'b' }) !== '/a/b'; });
		// FF44- RegExp#toString has a wrong name
		var INCORRECT_NAME = PROPER_FUNCTION_NAME && nativeToString.name !== TO_STRING;

		// `RegExp.prototype.toString` method
		// https://tc39.es/ecma262/#sec-regexp.prototype.tostring
		if (NOT_GENERIC || INCORRECT_NAME) {
		  defineBuiltIn(RegExpPrototype, TO_STRING, function toString() {
		    var R = anObject(this);
		    var pattern = $toString(R.source);
		    var flags = $toString(getRegExpFlags(R));
		    return '/' + pattern + '/' + flags;
		  }, { unsafe: true });
		}
		return es_regexp_toString;
	}

	requireEs_regexp_toString();

	const RESOURCE = {
	  /**
	   * Userscript resource: emojiRegex
	   */
	  EMOJI_REGEX: "emojiRegex",
	  /**
	   * Userscript resource: stylesheet
	   */
	  CSS: "css"
	};

	/**
	 * Url of the default avatar.
	 */
	const DEFAULT_AVATAR_URL = "https://abs.twimg.com/sticky/default_profile_images/default_profile.png";

	/**
	 * RegExp constants
	 */
	const REGEX = {
	  AVATAR_SUFFIX: /_(bigger|normal|(reasonably_)?small|\d*x\d+)/,
	  /**
	   * The RegExp for emojis.
	   */
	  EMOJI: (() => {
	    let text = GM_getResourceText(RESOURCE.EMOJI_REGEX);
	    if (!text || text.length == 0) {
	      globalLogger.error("error getting resource ".concat(RESOURCE.EMOJI_REGEX));
	      return null;
	    }
	    return new RegExp("(".concat(text, ")"), "gu");
	  })()
	};

	/**
	 * Public bearer token, used for API requests.
	 *
	 * Found in https://abs.twimg.com/responsive-web/web/main.5c0baa34.js
	 */
	const PUBLIC_BEARER = "AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA";

	/**
	 * Known modal pages.
	 */
	const MODAL_PAGES = {
	  "account": ["add", "switch"],
	  "compose": ["tweet", "post"],
	  "i": ["display", "keyboard_shortcuts", "flow", {
	    "lists": ["add_member", "create"]
	  }, "report", "twitter_blue_sign_up", "premium_sign_up"],
	  "intent": [],
	  "search_advanced": [],
	  "settings": ["trends", "profile"]
	};

	/**
	 * Array of title adjustments.
	 */
	const TITLE_ADJUSTMENTS = [{
	  location: "/settings/gt2",
	  title: "GoodTwitter2"
	}];

	/**
	 * Keys for GM_getValue / GM_setValue functions.
	 */
	const GM_KEYS = {
	  THEME: "theme",
	  DISMISSED_SIDEBAR_NOTICES: "dismissedSidebarNotices",
	  SETTINGS: "opt_gt2",
	  LEGACY_PROFILE_BANNER_HEIGHT: "legacyProfile.bannerHeight",
	  NEW_UI_USER_INFO: "newUi.userInfo"
	};

	/**
	 * Breakpoints for the layout.
	 *
	 * Breakpoints overview:
	 *
	 * name | left sb.  | right sb. | small sb. | dimensions        | note
	 * -----|-----------|-----------|-----------|-------------------|-----
	 * xxl  | yes       | yes       |           | > 1350px          |
	 * xl   | yes       | yes       | yes       | > 1230px          |
	 * lg   |           | yes       |           | 1095px - 1350px   |
	 * md   |           | yes       | yes       | 1095px - 1230px   |
	 * md   |           | yes       |           | 1005px - 1095px   | small sidebars auto applied
	 * sm   |           |           |           | < 1005px          |
	 * xs   |           |           |           | < 705px           |
	 */
	const BREAKPOINTS = {
	  EXTRA_EXTRA_LARGE: 1350,
	  EXTRA_LARGE: 1230,
	  MEDIUM: 1005};

	/**
	 * The top offset in px.
	 */
	const GLOBAL_TOP_OFFSET = 57;

	/**
	 * Sidebar visibility enum.
	 */
	let ESidebar = /*#__PURE__*/function (ESidebar) {
	  ESidebar[ESidebar["None"] = 1] = "None";
	  ESidebar[ESidebar["Left"] = 2] = "Left";
	  ESidebar[ESidebar["Right"] = 4] = "Right";
	  ESidebar[ESidebar["Both"] = 6] = "Both";
	  return ESidebar;
	}({});

	/** The choices of the setting "font", in the order they are shown. */
	const FONTS = ["classic", "browser", "original", "custom"];
	/** The fonts of the choice "classic", as shown in the settings (set in style/common/font-setting.scss). */
	const CLASSIC_FONTS = "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Ubuntu, \"Helvetica Neue\", sans-serif";

	/**
	 * The narrowest (= x.com's own) and the widest main column in px.
	 * @option widerMain
	 */
	const MIN_MAIN_WIDTH = 600;
	const MAX_MAIN_WIDTH = 2000;

	const INITIAL_SETTINGS = {
	  // timeline
	  forceLatest: false,
	  forceAllNotifications: false,
	  biggerPreviews: false,
	  // tweets
	  hideTranslateTweetButton: false,
	  tweetIconsPullLeft: false,
	  hideTweetGrokIcon: false,
	  showMediaWithContentWarnings: false,
	  showMediaWithContentWarningsSel: 7,
	  hideMoreTweets: false,
	  highlightLinkCards: false,
	  // sidebars
	  stickySidebars: true,
	  smallSidebars: false,
	  hideTrends: false,
	  leftTrends: true,
	  leftSidebarOnly: false,
	  // profile
	  legacyProfile: false,
	  squareAvatars: false,
	  profileMediaRedirect: false,
	  // global look
	  widerMain: false,
	  widerMainWidth: "800",
	  hideFollowSuggestions: false,
	  hideFollowSuggestionsTimelineSel: 7,
	  hideFollowSuggestionsSidebarSel: 3,
	  hideFollowSuggestionsProfileSel: 1,
	  hideRelevantPeople: false,
	  hideRelevantPeopleSel: 3,
	  font: "classic",
	  fontOverrideValue: "Arial",
	  fontStroke: false,
	  fontStrokeValue: "0.3",
	  colorOverride: false,
	  colorOverrideValue: "85, 102, 68",
	  hideAds: false,
	  hideGrokChatButtons: false,
	  rosettaIcons: false,
	  favoriteLikes: false,
	  birdIcon: true,
	  // other
	  updateNotifications: true,
	  expandTcoShortlinks: true
	};
	/**
	 * Settings helper class.
	 */
	class Settings {
	  /**
	   * Registers a callback that runs after a setting was changed on this page.
	   * @param listener the callback
	   */
	  static onChange(listener) {
	    Settings.listeners.push(listener);
	  }
	  static get data() {
	    let value = _objectSpread2({}, INITIAL_SETTINGS);
	    // Unknown keys are kept, so that a tab still running an older or newer version
	    // does not drop the settings it does not know when it saves. They are not put in the DOM.
	    const saved = GM_getValue(GM_KEYS.SETTINGS, {});
	    Object.assign(value, saved);
	    // "fontOverride" was the setting for a custom font before there were more choices
	    if (!saved.font && saved.fontOverride) value.font = "custom";
	    // a choice of another version
	    if (!FONTS.includes(value.font)) value.font = INITIAL_SETTINGS.font;
	    return new Proxy(value, {
	      set(target, prop, value) {
	        target[prop] = value;
	        GM_setValue(GM_KEYS.SETTINGS, target);
	        return true;
	      }
	    });
	  }

	  /**
	   * Sets all currently active settings in the DOM.
	   */
	  static setAllInDom() {
	    const data = Settings.data;
	    let key;
	    for (key of Object.keys(INITIAL_SETTINGS)) {
	      Settings.setInDom(key, data[key]);
	    }
	  }

	  /**
	   * Sets a settings value by key
	   * @param key the key of the setting
	   * @param value the new value
	   */
	  static set(key, value) {
	    // set in DOM
	    Settings.setInDom(key, value);

	    // internal
	    Settings.data[key] = value;

	    // @option colorOverride
	    if (key == "colorOverride" || key == "colorOverrideValue") {
	      if (Settings.get("colorOverride")) {
	        document.documentElement.style.setProperty("--color-raw-accent-override", Settings.get("colorOverrideValue"));
	      } else {
	        document.documentElement.style.removeProperty("--color-raw-accent-override");
	      }
	    }
	    Settings.listeners.forEach(l => l(key));
	  }

	  /**
	   * Sets a settings value in the DOM by
	   * adding a new class to the body element.
	   * @param key the key of the settings
	   * @param value the new value
	   */
	  static setInDom(key, value) {
	    const className = Settings.getClassName(key, value);

	    // a number setting has its value in the class name: drop the class of the previous value
	    if (typeof value === "number") {
	      const prefix = Settings.getClassName(key, false) + "-";
	      Array.from(document.body.classList).filter(c => c.startsWith(prefix) && c != className).forEach(c => document.body.classList.remove(c));
	    }
	    if (value) document.body.classList.add(className);else document.body.classList.remove(className);
	  }

	  /**
	   * Gets a single value
	   * @param key the key of the setting
	   * @returns the current value
	   */
	  static get(key) {
	    return Settings.data[key];
	  }

	  /**
	   * Toggles a boolean settings value.
	   * @param key the key of the setting
	   */
	  static toggle(key) {
	    if (typeof Settings.data[key] == "boolean") {
	      Settings.set(key, !Settings.get(key));
	    }
	  }

	  /**
	   * XORs a numeric settings value with a given number.
	   * @param key the key of the setting
	   * @param value the value to XOR with
	   */
	  static xor(key, value) {
	    let current = Settings.get(key);
	    if (typeof current == "number") {
	      Settings.set(key, current ^ value);
	    }
	  }

	  /**
	   * Gets a valid className string from a setting.
	   * @param key the key of the setting
	   * @param value the value of the setting. Only important for numeric settings
	   * @returns a className string
	   */
	  static getClassName(key, value) {
	    return "gt2-opt-".concat(key.camelCaseToKebabCase()).concat(typeof value === "number" ? "-".concat(value) : "");
	  }
	}
	_defineProperty(Settings, "listeners", []);

	var es_regexp_test = {};

	var hasRequiredEs_regexp_test;

	function requireEs_regexp_test () {
		if (hasRequiredEs_regexp_test) return es_regexp_test;
		hasRequiredEs_regexp_test = 1;
		// TODO: Remove from `core-js@4` since it's moved to entry points
		requireEs_regexp_exec();
		var $ = require_export();
		var call = requireFunctionCall();
		var isCallable = requireIsCallable();
		var anObject = requireAnObject();
		var toString = requireToString();

		var DELEGATES_TO_EXEC = function () {
		  var execCalled = false;
		  var re = /[ac]/;
		  re.exec = function () {
		    execCalled = true;
		    return /./.exec.apply(this, arguments);
		  };
		  return re.test('abc') === true && execCalled;
		}();

		var nativeTest = /./.test;

		// `RegExp.prototype.test` method
		// https://tc39.es/ecma262/#sec-regexp.prototype.test
		$({ target: 'RegExp', proto: true, forced: !DELEGATES_TO_EXEC }, {
		  test: function (S) {
		    var R = anObject(this);
		    var string = toString(S);
		    var exec = R.exec;
		    if (!isCallable(exec)) return call(nativeTest, R, string);
		    var result = call(exec, R, string);
		    if (result === null) return false;
		    anObject(result);
		    return true;
		  }
		});
		return es_regexp_test;
	}

	requireEs_regexp_test();

	var esnext_iterator_find = {};

	var es_iterator_find = {};

	var hasRequiredEs_iterator_find;

	function requireEs_iterator_find () {
		if (hasRequiredEs_iterator_find) return es_iterator_find;
		hasRequiredEs_iterator_find = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var iterate = requireIterate();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();

		var findWithoutClosingOnEarlyError = iteratorHelperWithoutClosingOnEarlyError('find', TypeError);

		// `Iterator.prototype.find` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.find
		$({ target: 'Iterator', proto: true, real: true, forced: findWithoutClosingOnEarlyError }, {
		  find: function find(predicate) {
		    anObject(this);
		    try {
		      aCallable(predicate);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (findWithoutClosingOnEarlyError) return call(findWithoutClosingOnEarlyError, this, predicate);

		    var record = getIteratorDirect(this);
		    var counter = 0;
		    return iterate(record, function (value, stop) {
		      if (predicate(value, counter++)) return stop(value);
		    }, { IS_RECORD: true, INTERRUPTED: true }).result;
		  }
		});
		return es_iterator_find;
	}

	var hasRequiredEsnext_iterator_find;

	function requireEsnext_iterator_find () {
		if (hasRequiredEsnext_iterator_find) return esnext_iterator_find;
		hasRequiredEsnext_iterator_find = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_find();
		return esnext_iterator_find;
	}

	requireEsnext_iterator_find();

	const _logger$t = new Logger("util");

	/**
	 * Checks if the current user is logged in.
	 * @return true if logged in, false if not
	 */
	function isLoggedIn() {
	  return document.cookie.match(/twid=u/) != null;
	}

	/**
	 * Gets the current display language.
	 * @return display language code
	 */
	function getLanguage() {
	  let lang = document.documentElement.lang;
	  return lang == "en-GB" ? "en" : lang;
	}

	/**
	 * Gets the localized version of a string.
	 * Defaults to the english version.
	 * @param key the key of the string
	 * @returns the localized string
	 */
	function getLocalizedString(key) {
	  if (!i18n) {
	    _logger$t.error("error getting i18n data.");
	    return key;
	  }
	  let lang = getLanguage();
	  if (!Object.keys(i18n).includes(lang)) {
	    _logger$t.warn("the language file for ".concat(lang, " does not exist yet. falling back to english."));
	    lang = "en";
	  }
	  if (!Object.keys(i18n[lang]).includes(key)) {
	    if (!hasLocalizedString(key)) {
	      _logger$t.error("the string \"".concat(key, "\" does not exist."));
	      return null;
	    }
	    _logger$t.warn("the language file for ".concat(lang, " does not contain a translation for the string \"").concat(key, "\". falling back to english."));
	    lang = "en";
	  }
	  return i18n[lang][key];
	}

	/**
	 * Checks whether a string has a localized version or not.
	 * @param key the key of the string
	 * @returns true if the string has a localized version
	 */
	function hasLocalizedString(key) {
	  return Object.keys(i18n["en"]).includes(key);
	}
	function getLocalizedReplaceableString(key, val) {
	  let loc = getLocalizedString(key);
	  Object.entries(val).forEach(e => {
	    loc = loc.replace("$".concat(e[0], "$"), e[1].toString());
	  });
	  return loc;
	}

	/**
	 * Execute a callback function on elements once they are available in the DOM.
	 * Heavily based on https://gist.github.com/BrockA/2625891 but without jQuery.
	 * @param selector a valid CSS selector string
	 * @param callback the callback function to execute. Gets passed the added element node
	 */
	function waitForElements(selector, callback) {
	  var _options$parentElemen, _options$mutationObse, _options$signal, _options$signal2;
	  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
	  const parentElement = (_options$parentElemen = options.parentElement) !== null && _options$parentElemen !== void 0 ? _options$parentElemen : document.documentElement;
	  const waitOnce = typeof options.waitOnce == "undefined" ? true : options.waitOnce;
	  let results = parentElement.querySelectorAll(selector);
	  forEachNode(results, callback);
	  const observer = new MutationObserver(() => {
	    results = parentElement.querySelectorAll(selector);
	    if (results.length > 0) {
	      if (waitOnce) observer.disconnect();
	      forEachNode(results, callback);
	    }
	  });
	  observer.observe(parentElement, _objectSpread2({
	    childList: true,
	    subtree: true
	  }, (_options$mutationObse = options.mutationObserverOptions) !== null && _options$mutationObse !== void 0 ? _options$mutationObse : {}));

	  // the callback may have aborted already
	  if ((_options$signal = options.signal) !== null && _options$signal !== void 0 && _options$signal.aborted) observer.disconnect();
	  (_options$signal2 = options.signal) === null || _options$signal2 === void 0 || _options$signal2.addEventListener("abort", () => observer.disconnect());
	}
	function forEachNode(results, callback) {
	  results.forEach(node => {
	    if (!node.alreadyFound) {
	      callback(node);
	      node.alreadyFound = true;
	    }
	  });
	}

	/**
	 * Watch a given element for changes and execute a callback function when they happen.
	 * @param selector a valid CSS selector string of the element to watch
	 * @param callback the function to execute when a change happens
	 * @param options additional options for the observe function
	 * @param waitOnce if set to false, continue to search for new elements even after the first match is found
	 */
	function watchForElementChanges(selector, callback) {
	  var _options$mutationObse2, _options$signal3;
	  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
	  let observer;
	  const observerOptions = (_options$mutationObse2 = options.mutationObserverOptions) !== null && _options$mutationObse2 !== void 0 ? _options$mutationObse2 : {};
	  options.mutationObserverOptions = {};
	  waitForElements(selector, element => {
	    callback(element);
	    if (observer) observer.disconnect();
	    observer = new MutationObserver(mutationRecord => {
	      mutationRecord.forEach(() => callback(element));
	    });
	    observer.observe(element, _objectSpread2({
	      attributes: true,
	      childList: true
	    }, observerOptions));
	  }, options);
	  (_options$signal3 = options.signal) === null || _options$signal3 === void 0 || _options$signal3.addEventListener("abort", () => {
	    var _observer;
	    return (_observer = observer) === null || _observer === void 0 ? void 0 : _observer.disconnect();
	  });
	}

	/**
	 * Waits for 2 elements.
	 * Usually used to transfer data from one element to the other.
	 *
	 * Same as using `watchForElementChanges` on the source element and `waitForElements` on the destination element.
	 * @param sourceSelector the selector for the first element (source)
	 * @param destinationSelector the selector for the second element (destination)
	 * @param callback the callback function to execute. Gets passed the added element nodes
	 * @param options additional options for the observe function
	 * @param waitOnce if set to false, continue to search for new elements even after the first match is found
	 */
	function watchForMultipleElementChanges(sourceSelector, destinationSelector, callback) {
	  let sourceOptions = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
	  let destinationOptions = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
	  let source;
	  let destination;
	  watchForElementChanges(sourceSelector, e => {
	    source = e;
	    if (destination) callback(source, destination);
	  }, sourceOptions);
	  waitForElements(destinationSelector, e => {
	    destination = e;
	    if (source) callback(source, destination);
	  }, destinationOptions);
	}

	/**
	 * Get information about the currently logged in account.
	 * TODO use react thing
	 * @returns user info object
	 */
	function getCurrentUserInfo() {
	  if (window.userInfo) return window.userInfo;
	  let user = null;
	  try {
	    for (let e of Array.from(document.querySelectorAll("#react-root ~ script"))) {
	      if (e.textContent.includes("__INITIAL_STATE__")) {
	        let match = e.textContent.match(/__INITIAL_STATE__=(\{.*?});window/);
	        if (match) {
	          var _Object$values$, _initialState$entitie;
	          let initialState = JSON.parse(match[1]);
	          user = (_Object$values$ = Object.values(initialState === null || initialState === void 0 || (_initialState$entitie = initialState.entities) === null || _initialState$entitie === void 0 || (_initialState$entitie = _initialState$entitie.users) === null || _initialState$entitie === void 0 ? void 0 : _initialState$entitie.entities)[0]) !== null && _Object$values$ !== void 0 ? _Object$values$ : null;
	        }
	        break;
	      }
	    }
	  } catch (e) {
	    _logger$t.error(e);
	  }
	  if (user) {
	    window.userInfo = {
	      bannerUrl: user.profile_banner_url,
	      avatarUrl: user.profile_image_url_https.replace("_normal", "_bigger"),
	      screenName: user.screen_name,
	      name: user.name,
	      id: user.id_str,
	      stats: {
	        tweets: user.statuses_count,
	        followers: user.followers_count,
	        following: user.friends_count
	      }
	    };
	    _logger$t.info("got user info", window.userInfo);
	  } else {
	    _logger$t.error("match of __INITIAL_STATE__ unsuccessful, falling back to default values");
	    window.userInfo = {
	      bannerUrl: "",
	      avatarUrl: DEFAULT_AVATAR_URL,
	      screenName: "youarenotloggedin",
	      name: "Anonymous",
	      id: "0",
	      stats: {
	        tweets: 0,
	        followers: 0,
	        following: 0
	      }
	    };
	  }
	  return window.userInfo;
	}

	/**
	 * Adds a click EventListener to a mock element.
	 * @param mockElement the mock element to append the listener to
	 * @param original the original element to click on
	 * @param callback an optional callback
	 */
	function addClickHandlerToMockElement(mockElement, original, callback) {
	  mockElement.addEventListener("click", event => {
	    const originalElement = typeof original == "function" ? original() : original;
	    if (event.ctrlKey || originalElement == null) return;
	    event.preventDefault();
	    if (originalElement.onclick) originalElement.click();else originalElement.dispatchEvent(new MouseEvent("click", {
	      bubbles: true
	    }));
	    if (callback) callback();
	  });
	}

	/**
	 * Gets the current sidebar type.
	 */
	function getSidebarType() {
	  let smallSidebars = Settings.get("smallSidebars");
	  let width = window.innerWidth;

	  // @option leftSidebarOnly: the right sidebar holds everything, the styles put it on the left
	  if (Settings.get("leftSidebarOnly")) return width > BREAKPOINTS.MEDIUM ? ESidebar.Right : ESidebar.None;
	  if (!smallSidebars && width > BREAKPOINTS.EXTRA_EXTRA_LARGE || smallSidebars && width > BREAKPOINTS.EXTRA_LARGE) return ESidebar.Both;
	  if (width > BREAKPOINTS.MEDIUM) return ESidebar.Right;
	  return ESidebar.None;
	}

	/**
	 * Checks, if an enum value is set via logical and.
	 * @param source the enum to check
	 * @param value the value
	 */
	function isSet(source, value) {
	  return value == (source & value);
	}

	/**
	 * Checks, if a sidebar notice has been dismissed.
	 * @param key the key of the notice to check
	 * @returns true, if the notice has been dismissed
	 */
	function isSidebarNoticeDismissed(key) {
	  return GM_getValue(GM_KEYS.DISMISSED_SIDEBAR_NOTICES, []).includes(key);
	}

	/**
	 * Dismisses a sidebar notice.
	 * @param key the key of the notice to dismiss.
	 */
	function dismissSidebarNotice(key) {
	  let notices = GM_getValue(GM_KEYS.DISMISSED_SIDEBAR_NOTICES, []);
	  notices.push(key);
	  GM_setValue(GM_KEYS.DISMISSED_SIDEBAR_NOTICES, notices);
	  _logger$t.debug("dismissed sidebar notice with key: ", key);
	}

	/**
	 * Expands a t.co shortlink.
	 * @param anchor the a element to replace its href
	 * @param urls the urls to search for the correct t.co expansion
	 */
	function expandTcoShortlink(anchor, urls) {
	  const tcoUrl = anchor.getAttribute("href").split("?")[0];
	  if (!tcoUrl.includes("//t.co/")) return;
	  const url = urls.find(e => e.url == tcoUrl);
	  if (!url) {
	    _logger$t.error("expandTcoShortlinks: error getting url object", anchor, tcoUrl);
	    return;
	  }
	  if (!url.expanded_url) {
	    _logger$t.error("expandTcoShortlinks: url object has no expanded_url", anchor, url);
	    return;
	  }
	  anchor.setAttribute("href", url.expanded_url);
	  _logger$t.debug("expanded", tcoUrl, "to", url.expanded_url);
	}
	function getSvgSelector(svg) {
	  const match = svg.match(/(d="[^"]+")/);
	  if (!match) {
	    _logger$t.error("Error extracting svg selector from svg:", svg);
	    return ".gt2-matches-nothing";
	  }
	  return "[".concat(match[1], "]");
	}

	/**
	 * Gets the link to the release notes of the given version.
	 * The repository comes from the `@homepage` of our own script header,
	 * so builds from forks link to their own releases.
	 * Test builds have no release of their own and link to the releases page.
	 * @param version the script version
	 */
	function getChangelogUrl(version) {
	  var _homepage, _GM_info$scriptMetaSt, _homepage$match$, _homepage$match;
	  const homepage = (_homepage = GM_info.script.homepage) !== null && _homepage !== void 0 ? _homepage : (_GM_info$scriptMetaSt = GM_info.scriptMetaStr) === null || _GM_info$scriptMetaSt === void 0 || (_GM_info$scriptMetaSt = _GM_info$scriptMetaSt.match(/^\/\/\s*@homepage(?:URL)?\s+(\S+)/m)) === null || _GM_info$scriptMetaSt === void 0 ? void 0 : _GM_info$scriptMetaSt[1];
	  const repo = (_homepage$match$ = homepage === null || homepage === void 0 || (_homepage$match = homepage.match(/^https:\/\/github\.com\/[^/]+\/[^/#?]+/)) === null || _homepage$match === void 0 ? void 0 : _homepage$match[0]) !== null && _homepage$match$ !== void 0 ? _homepage$match$ : "https://github.com/Bl4Cc4t/GoodTwitter2";
	  return /-test\.\d+$/.test(version) ? "".concat(repo, "/releases") : "".concat(repo, "/releases/tag/v").concat(version);
	}

	const _logger$s = new Logger("component", "link-cards");

	/**
	 * Makes link cards (images that open an external site) easy to tell apart from photos.
	 * The border comes from CSS. Here the "From example.com" line below the card is
	 * replaced with where the card leads to ("↗ example.com").
	 * Small cards (with a small image or none) have no such line, but name the site inside the card.
	 * Works on both the classic and the new UI. Turning the option off restores the line.
	 * @option highlightLinkCards
	 */
	function initializeLinkCardHighlight() {
	  let scheduled = false;
	  const update = () => {
	    scheduled = false;
	    if (!Settings.get("highlightLinkCards")) return;
	    // classic UI: the card is [data-testid="card.wrapper"], followed by a box holding the "From …" link
	    document.querySelectorAll("[data-testid=\"card.wrapper\"]").forEach(wrapper => {
	      var _wrapper$nextElementS2;
	      // several images: every slide is a link of its own, and the "From …" line is a button without a link
	      const slides = wrapper.querySelectorAll("[data-testid=\"ScrollSnap-List\"] a[target=_blank]:has(img)");
	      if (slides.length) {
	        var _wrapper$nextElementS;
	        // marked before the slides were there
	        if (wrapper.hasAttribute("data-gt2-link-card")) wrapper.removeAttribute("data-gt2-link-card");
	        const button = (_wrapper$nextElementS = wrapper.nextElementSibling) === null || _wrapper$nextElementS === void 0 ? void 0 : _wrapper$nextElementS.querySelector("a[target=_blank], button");
	        slides.forEach(card => highlight(card, button));
	        return;
	      }
	      const from = (_wrapper$nextElementS2 = wrapper.nextElementSibling) === null || _wrapper$nextElementS2 === void 0 ? void 0 : _wrapper$nextElementS2.querySelector("a[target=_blank]");
	      const link = wrapper.querySelector("a[target=_blank]");
	      // small card: no line below, the first line inside the card is the domain
	      const domain = wrapper.querySelector("[data-testid=\"card.layoutSmall.detail\"] > :first-child:not(:only-child)");
	      if (link) highlight(wrapper, from !== null && from !== void 0 ? from : domain, link);
	    });
	    // new UI: the card is a link holding the image, directly followed by the "From …" link
	    document.querySelectorAll("a[target=_blank]:has(img) + a[target=_blank]:not(:has(img))").forEach(from => {
	      highlight(from.previousElementSibling, from);
	    });
	    // new UI, small card: one link holding a square (image or icon) and the texts, the first one is the domain
	    document.querySelectorAll("article a[target=_blank]:has(> .aspect-square)").forEach(card => {
	      const domain = card.querySelector(":scope > .aspect-square + div > :first-child:not(:only-child)");
	      if (domain) highlight(card, domain, card);
	    });
	    // new UI, several images: every slide is a link of its own, the "From …" link follows the whole carousel
	    document.querySelectorAll(":has([data-card-slide] a[target=_blank]) + a[target=_blank]:not(:has(img))").forEach(from => {
	      from.previousElementSibling.querySelectorAll("[data-card-slide] a[target=_blank]:has(img)").forEach(card => {
	        highlight(card, from);
	      });
	    });
	  };
	  new MutationObserver(() => {
	    if (scheduled) return;
	    scheduled = true;
	    setTimeout(update, 100);
	  }).observe(document.documentElement, {
	    childList: true,
	    characterData: true,
	    subtree: true,
	    // t.co links are expanded later by changing only their href
	    attributes: true,
	    attributeFilter: ["href"]
	  });
	  Settings.onChange(key => {
	    if (key != "highlightLinkCards") return;
	    if (Settings.get(key)) update();else restoreLabels();
	  });
	  update();
	}

	/** The replaced "From …" lines: the element holding the text, our text and X's text. */
	const _labels = new WeakMap();

	/** The inline colors that X gave the elements of these lines. */
	const _colors = new WeakMap();

	/**
	 * Puts the "From …" lines of X back. The marks of the cards can stay, their style depends on the option.
	 */
	function restoreLabels() {
	  document.querySelectorAll("[data-gt2-link-card-destination]").forEach(from => {
	    const replaced = _labels.get(from);
	    if (replaced && replaced.label.textContent == replaced.text) replaced.label.textContent = replaced.original;
	    for (const el of [from, replaced === null || replaced === void 0 ? void 0 : replaced.label]) {
	      const color = _colors.get(el);
	      if (color !== null && color !== void 0 && color.value) el.style.setProperty("color", color.value, color.priority);else el === null || el === void 0 || el.style.removeProperty("color");
	    }
	    from.removeAttribute("data-gt2-link-card-destination");
	  });
	}

	/**
	 * Marks a link card and replaces its "From …" line with its destination.
	 * The marks are data attributes, not classes: X re-renders the className of these
	 * elements (which drops added classes without any childList change), but keeps other attributes.
	 * Every step checks first, so that it never writes an unchanged value (that would wake the observer again).
	 * @param card the card element
	 * @param from the "From …" link (or button) below the card, or the domain inside a small card
	 * @param link the link to take the destination from if `from` is not a link itself
	 */
	function highlight(card, from, link) {
	  if (!card.hasAttribute("data-gt2-link-card")) card.setAttribute("data-gt2-link-card", "");
	  if (!from) return;
	  let host = "";
	  const target = from instanceof HTMLAnchorElement ? from : link;
	  if (target) {
	    try {
	      host = new URL(target.href).hostname.replace(/^www\./, "");
	    } catch (_unused) {
	      return;
	    }
	  }
	  // the element holding the text
	  let label = from;
	  while (label.children.length == 1) label = label.firstElementChild;

	  // The link can still be a t.co link (GT2 cannot always expand it, e.g. when it runs
	  // isolated from the page in Firefox). X's own line names the site ("From example.com"),
	  // so take the domain from there. The same goes for the buttons, which have no link.
	  if (!host || isTwitterHost(host)) {
	    var _label$textContent$ma;
	    const shown = (_label$textContent$ma = label.textContent.match(/(?:[a-z0-9-]+\.)+[a-z]{2,}/i)) === null || _label$textContent$ma === void 0 || (_label$textContent$ma = _label$textContent$ma[0]) === null || _label$textContent$ma === void 0 ? void 0 : _label$textContent$ma.toLowerCase().replace(/^www\./, "");
	    if (!shown || isTwitterHost(shown)) return;
	    host = shown;
	  }
	  const text = getLocalizedString("linkCardDestination").replace("$domain$", host);
	  if (label.textContent != text) {
	    // our own text is replaced when the destination gets known later
	    const previous = _labels.get(from);
	    const original = (previous === null || previous === void 0 ? void 0 : previous.text) == label.textContent ? previous.original : label.textContent;
	    _labels.set(from, {
	      label,
	      text,
	      original
	    });
	    label.textContent = text;
	    _logger$s.debug("link card destination:", host);
	  }
	  if (!from.hasAttribute("data-gt2-link-card-destination")) from.setAttribute("data-gt2-link-card-destination", "");
	  // the new UI colors the text with an !important rule in a cascade layer, which beats our stylesheet
	  for (const el of [from, label]) {
	    if (el.style.getPropertyValue("color") != "var(--color-accent)") {
	      _colors.set(el, {
	        value: el.style.getPropertyValue("color"),
	        priority: el.style.getPropertyPriority("color")
	      });
	      el.style.setProperty("color", "var(--color-accent)", "important");
	    }
	  }
	}
	function isTwitterHost(host) {
	  return host == "t.co" || host == "x.com" || host == "twitter.com";
	}

	var es_array_flatMap = {};

	var flattenIntoArray_1;
	var hasRequiredFlattenIntoArray;

	function requireFlattenIntoArray () {
		if (hasRequiredFlattenIntoArray) return flattenIntoArray_1;
		hasRequiredFlattenIntoArray = 1;
		var isArray = requireIsArray();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var doesNotExceedSafeInteger = requireDoesNotExceedSafeInteger();
		var bind = requireFunctionBindContext();

		// `FlattenIntoArray` abstract operation
		// https://tc39.github.io/proposal-flatMap/#sec-FlattenIntoArray
		var flattenIntoArray = function (target, original, source, sourceLen, start, depth, mapper, thisArg) {
		  var targetIndex = start;
		  var sourceIndex = 0;
		  var mapFn = mapper ? bind(mapper, thisArg) : false;
		  var element, elementLen;

		  while (sourceIndex < sourceLen) {
		    if (sourceIndex in source) {
		      element = mapFn ? mapFn(source[sourceIndex], sourceIndex, original) : source[sourceIndex];

		      if (depth > 0 && isArray(element)) {
		        elementLen = lengthOfArrayLike(element);
		        targetIndex = flattenIntoArray(target, original, element, elementLen, targetIndex, depth - 1) - 1;
		      } else {
		        doesNotExceedSafeInteger(targetIndex + 1);
		        target[targetIndex] = element;
		      }

		      targetIndex++;
		    }
		    sourceIndex++;
		  }
		  return targetIndex;
		};

		flattenIntoArray_1 = flattenIntoArray;
		return flattenIntoArray_1;
	}

	var hasRequiredEs_array_flatMap;

	function requireEs_array_flatMap () {
		if (hasRequiredEs_array_flatMap) return es_array_flatMap;
		hasRequiredEs_array_flatMap = 1;
		var $ = require_export();
		var flattenIntoArray = requireFlattenIntoArray();
		var aCallable = requireACallable();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var arraySpeciesCreate = requireArraySpeciesCreate();

		// `Array.prototype.flatMap` method
		// https://tc39.es/ecma262/#sec-array.prototype.flatmap
		$({ target: 'Array', proto: true }, {
		  flatMap: function flatMap(callbackfn /* , thisArg */) {
		    var O = toObject(this);
		    var sourceLen = lengthOfArrayLike(O);
		    var A;
		    aCallable(callbackfn);
		    A = arraySpeciesCreate(O, 0);
		    A.length = flattenIntoArray(A, O, O, sourceLen, 0, 1, callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    return A;
		  }
		});
		return es_array_flatMap;
	}

	requireEs_array_flatMap();

	var es_array_reduce = {};

	var arrayReduce;
	var hasRequiredArrayReduce;

	function requireArrayReduce () {
		if (hasRequiredArrayReduce) return arrayReduce;
		hasRequiredArrayReduce = 1;
		var aCallable = requireACallable();
		var toObject = requireToObject();
		var IndexedObject = requireIndexedObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();

		var $TypeError = TypeError;

		var REDUCE_EMPTY = 'Reduce of empty array with no initial value';

		// `Array.prototype.{ reduce, reduceRight }` methods implementation
		var createMethod = function (IS_RIGHT) {
		  return function (that, callbackfn, argumentsLength, memo) {
		    var O = toObject(that);
		    var self = IndexedObject(O);
		    var length = lengthOfArrayLike(O);
		    aCallable(callbackfn);
		    if (length === 0 && argumentsLength < 2) throw new $TypeError(REDUCE_EMPTY);
		    var index = IS_RIGHT ? length - 1 : 0;
		    var i = IS_RIGHT ? -1 : 1;
		    if (argumentsLength < 2) while (true) {
		      if (index in self) {
		        memo = self[index];
		        index += i;
		        break;
		      }
		      index += i;
		      if (IS_RIGHT ? index < 0 : length <= index) {
		        throw new $TypeError(REDUCE_EMPTY);
		      }
		    }
		    for (;IS_RIGHT ? index >= 0 : length > index; index += i) if (index in self) {
		      memo = callbackfn(memo, self[index], index, O);
		    }
		    return memo;
		  };
		};

		arrayReduce = {
		  // `Array.prototype.reduce` method
		  // https://tc39.es/ecma262/#sec-array.prototype.reduce
		  left: createMethod(false),
		  // `Array.prototype.reduceRight` method
		  // https://tc39.es/ecma262/#sec-array.prototype.reduceright
		  right: createMethod(true)
		};
		return arrayReduce;
	}

	var arrayMethodIsStrict;
	var hasRequiredArrayMethodIsStrict;

	function requireArrayMethodIsStrict () {
		if (hasRequiredArrayMethodIsStrict) return arrayMethodIsStrict;
		hasRequiredArrayMethodIsStrict = 1;
		var fails = requireFails();

		arrayMethodIsStrict = function (METHOD_NAME, argument) {
		  var method = [][METHOD_NAME];
		  return !!method && fails(function () {
		    // eslint-disable-next-line no-useless-call -- required for testing
		    method.call(null, argument || function () { return 1; }, 1);
		  });
		};
		return arrayMethodIsStrict;
	}

	var environment;
	var hasRequiredEnvironment;

	function requireEnvironment () {
		if (hasRequiredEnvironment) return environment;
		hasRequiredEnvironment = 1;
		/* global Bun, Deno -- detection */
		var globalThis = requireGlobalThis();
		var userAgent = requireEnvironmentUserAgent();
		var classof = requireClassofRaw();

		var userAgentStartsWith = function (string) {
		  return userAgent.slice(0, string.length) === string;
		};

		environment = (function () {
		  if (userAgentStartsWith('Bun/')) return 'BUN';
		  if (userAgentStartsWith('Cloudflare-Workers')) return 'CLOUDFLARE';
		  if (userAgentStartsWith('Deno/')) return 'DENO';
		  if (userAgentStartsWith('Node.js/')) return 'NODE';
		  if (globalThis.Bun && typeof Bun.version == 'string') return 'BUN';
		  if (globalThis.Deno && typeof Deno.version == 'object') return 'DENO';
		  if (classof(globalThis.process) === 'process') return 'NODE';
		  if (globalThis.window && globalThis.document) return 'BROWSER';
		  return 'REST';
		})();
		return environment;
	}

	var environmentIsNode;
	var hasRequiredEnvironmentIsNode;

	function requireEnvironmentIsNode () {
		if (hasRequiredEnvironmentIsNode) return environmentIsNode;
		hasRequiredEnvironmentIsNode = 1;
		var ENVIRONMENT = requireEnvironment();

		environmentIsNode = ENVIRONMENT === 'NODE';
		return environmentIsNode;
	}

	var hasRequiredEs_array_reduce;

	function requireEs_array_reduce () {
		if (hasRequiredEs_array_reduce) return es_array_reduce;
		hasRequiredEs_array_reduce = 1;
		var $ = require_export();
		var $reduce = requireArrayReduce().left;
		var arrayMethodIsStrict = requireArrayMethodIsStrict();
		var CHROME_VERSION = requireEnvironmentV8Version();
		var IS_NODE = requireEnvironmentIsNode();

		// Chrome 80-82 has a critical bug
		// https://bugs.chromium.org/p/chromium/issues/detail?id=1049982
		var CHROME_BUG = !IS_NODE && CHROME_VERSION > 79 && CHROME_VERSION < 83;
		var FORCED = CHROME_BUG || !arrayMethodIsStrict('reduce');

		// `Array.prototype.reduce` method
		// https://tc39.es/ecma262/#sec-array.prototype.reduce
		$({ target: 'Array', proto: true, forced: FORCED }, {
		  reduce: function reduce(callbackfn /* , initialValue */) {
		    var length = arguments.length;
		    return $reduce(this, callbackfn, length, length > 1 ? arguments[1] : undefined);
		  }
		});
		return es_array_reduce;
	}

	requireEs_array_reduce();

	var es_array_unscopables_flatMap = {};

	var hasRequiredEs_array_unscopables_flatMap;

	function requireEs_array_unscopables_flatMap () {
		if (hasRequiredEs_array_unscopables_flatMap) return es_array_unscopables_flatMap;
		hasRequiredEs_array_unscopables_flatMap = 1;
		// this method was added to unscopables after implementation
		// in popular engines, so it's moved to a separate module
		var addToUnscopables = requireAddToUnscopables();

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables('flatMap');
		return es_array_unscopables_flatMap;
	}

	requireEs_array_unscopables_flatMap();

	var es_parseFloat = {};

	var whitespaces;
	var hasRequiredWhitespaces;

	function requireWhitespaces () {
		if (hasRequiredWhitespaces) return whitespaces;
		hasRequiredWhitespaces = 1;
		// a string of all valid unicode whitespaces
		whitespaces = '\u0009\u000A\u000B\u000C\u000D\u0020\u00A0\u1680\u2000\u2001\u2002' +
		  '\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF';
		return whitespaces;
	}

	var stringTrim;
	var hasRequiredStringTrim;

	function requireStringTrim () {
		if (hasRequiredStringTrim) return stringTrim;
		hasRequiredStringTrim = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var toString = requireToString();
		var whitespaces = requireWhitespaces();

		var replace = uncurryThis(''.replace);
		var ltrim = RegExp('^[' + whitespaces + ']+');
		var rtrim = RegExp('(^|[^' + whitespaces + '])[' + whitespaces + ']+$');

		// `String.prototype.{ trim, trimStart, trimEnd, trimLeft, trimRight }` methods implementation
		var createMethod = function (TYPE) {
		  return function ($this) {
		    var string = toString(requireObjectCoercible($this));
		    if (TYPE & 1) string = replace(string, ltrim, '');
		    if (TYPE & 2) string = replace(string, rtrim, '$1');
		    return string;
		  };
		};

		stringTrim = {
		  // `String.prototype.{ trimLeft, trimStart }` methods
		  // https://tc39.es/ecma262/#sec-string.prototype.trimstart
		  start: createMethod(1),
		  // `String.prototype.{ trimRight, trimEnd }` methods
		  // https://tc39.es/ecma262/#sec-string.prototype.trimend
		  end: createMethod(2),
		  // `String.prototype.trim` method
		  // https://tc39.es/ecma262/#sec-string.prototype.trim
		  trim: createMethod(3)
		};
		return stringTrim;
	}

	var numberParseFloat;
	var hasRequiredNumberParseFloat;

	function requireNumberParseFloat () {
		if (hasRequiredNumberParseFloat) return numberParseFloat;
		hasRequiredNumberParseFloat = 1;
		var globalThis = requireGlobalThis();
		var fails = requireFails();
		var uncurryThis = requireFunctionUncurryThis();
		var toString = requireToString();
		var trim = requireStringTrim().trim;
		var whitespaces = requireWhitespaces();

		var charAt = uncurryThis(''.charAt);
		var $parseFloat = globalThis.parseFloat;
		var Symbol = globalThis.Symbol;
		var ITERATOR = Symbol && Symbol.iterator;
		var FORCED = 1 / $parseFloat(whitespaces + '-0') !== -Infinity
		  // MS Edge 18- broken with boxed symbols
		  || (ITERATOR && !fails(function () { $parseFloat(Object(ITERATOR)); }));

		// `parseFloat` method
		// https://tc39.es/ecma262/#sec-parsefloat-string
		numberParseFloat = FORCED ? function parseFloat(string) {
		  var trimmedString = trim(toString(string));
		  var result = $parseFloat(trimmedString);
		  return result === 0 && charAt(trimmedString, 0) === '-' ? -0 : result;
		} : $parseFloat;
		return numberParseFloat;
	}

	var hasRequiredEs_parseFloat;

	function requireEs_parseFloat () {
		if (hasRequiredEs_parseFloat) return es_parseFloat;
		hasRequiredEs_parseFloat = 1;
		var $ = require_export();
		var $parseFloat = requireNumberParseFloat();

		// `parseFloat` method
		// https://tc39.es/ecma262/#sec-parsefloat-string
		$({ global: true, forced: parseFloat !== $parseFloat }, {
		  parseFloat: $parseFloat
		});
		return es_parseFloat;
	}

	requireEs_parseFloat();

	var esnext_iterator_map = {};

	var es_iterator_map = {};

	var hasRequiredEs_iterator_map;

	function requireEs_iterator_map () {
		if (hasRequiredEs_iterator_map) return es_iterator_map;
		hasRequiredEs_iterator_map = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var createIteratorProxy = requireIteratorCreateProxy();
		var callWithSafeIterationClosing = requireCallWithSafeIterationClosing();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperThrowsOnInvalidIterator = requireIteratorHelperThrowsOnInvalidIterator();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();
		var IS_PURE = requireIsPure();

		var MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR = !IS_PURE && !iteratorHelperThrowsOnInvalidIterator('map', function () { /* empty */ });
		var mapWithoutClosingOnEarlyError = !IS_PURE && !MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR
		  && iteratorHelperWithoutClosingOnEarlyError('map', TypeError);

		var FORCED = IS_PURE || MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR || mapWithoutClosingOnEarlyError;

		var IteratorProxy = createIteratorProxy(function () {
		  var iterator = this.iterator;
		  var result = anObject(call(this.next, iterator));
		  var done = this.done = !!result.done;
		  if (!done) return callWithSafeIterationClosing(iterator, this.mapper, [result.value, this.counter++], true);
		});

		// `Iterator.prototype.map` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.map
		$({ target: 'Iterator', proto: true, real: true, forced: FORCED }, {
		  map: function map(mapper) {
		    anObject(this);
		    try {
		      aCallable(mapper);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (mapWithoutClosingOnEarlyError) return call(mapWithoutClosingOnEarlyError, this, mapper);

		    return new IteratorProxy(getIteratorDirect(this), {
		      mapper: mapper
		    });
		  }
		});
		return es_iterator_map;
	}

	var hasRequiredEsnext_iterator_map;

	function requireEsnext_iterator_map () {
		if (hasRequiredEsnext_iterator_map) return esnext_iterator_map;
		hasRequiredEsnext_iterator_map = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_map();
		return esnext_iterator_map;
	}

	requireEsnext_iterator_map();

	var esnext_iterator_reduce = {};

	var es_iterator_reduce = {};

	var hasRequiredEs_iterator_reduce;

	function requireEs_iterator_reduce () {
		if (hasRequiredEs_iterator_reduce) return es_iterator_reduce;
		hasRequiredEs_iterator_reduce = 1;
		var $ = require_export();
		var iterate = requireIterate();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();
		var apply = requireFunctionApply();
		var fails = requireFails();

		var $TypeError = TypeError;

		// https://bugs.webkit.org/show_bug.cgi?id=291651
		var FAILS_ON_INITIAL_UNDEFINED = fails(function () {
		  // eslint-disable-next-line es/no-iterator-prototype-reduce, es/no-array-prototype-keys, array-callback-return -- required for testing
		  [].keys().reduce(function () { /* empty */ }, undefined);
		});

		var reduceWithoutClosingOnEarlyError = !FAILS_ON_INITIAL_UNDEFINED && iteratorHelperWithoutClosingOnEarlyError('reduce', $TypeError);

		// `Iterator.prototype.reduce` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.reduce
		$({ target: 'Iterator', proto: true, real: true, forced: FAILS_ON_INITIAL_UNDEFINED || reduceWithoutClosingOnEarlyError }, {
		  reduce: function reduce(reducer /* , initialValue */) {
		    anObject(this);
		    try {
		      aCallable(reducer);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    var noInitial = arguments.length < 2;
		    var accumulator = noInitial ? undefined : arguments[1];
		    if (reduceWithoutClosingOnEarlyError) {
		      return apply(reduceWithoutClosingOnEarlyError, this, noInitial ? [reducer] : [reducer, accumulator]);
		    }
		    var record = getIteratorDirect(this);
		    var counter = 0;
		    iterate(record, function (value) {
		      if (noInitial) {
		        noInitial = false;
		        accumulator = value;
		      } else {
		        accumulator = reducer(accumulator, value, counter);
		      }
		      counter++;
		    }, { IS_RECORD: true });
		    if (noInitial) throw new $TypeError('Reduce of empty iterator with no initial value');
		    return accumulator;
		  }
		});
		return es_iterator_reduce;
	}

	var hasRequiredEsnext_iterator_reduce;

	function requireEsnext_iterator_reduce () {
		if (hasRequiredEsnext_iterator_reduce) return esnext_iterator_reduce;
		hasRequiredEsnext_iterator_reduce = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_reduce();
		return esnext_iterator_reduce;
	}

	requireEsnext_iterator_reduce();

	var es_string_trim = {};

	var stringTrimForced;
	var hasRequiredStringTrimForced;

	function requireStringTrimForced () {
		if (hasRequiredStringTrimForced) return stringTrimForced;
		hasRequiredStringTrimForced = 1;
		var PROPER_FUNCTION_NAME = requireFunctionName().PROPER;
		var fails = requireFails();
		var whitespaces = requireWhitespaces();

		var non = '\u200B\u0085\u180E';

		// check that a method works with the correct list
		// of whitespaces and has a correct name
		stringTrimForced = function (METHOD_NAME) {
		  return fails(function () {
		    return !!whitespaces[METHOD_NAME]()
		      || non[METHOD_NAME]() !== non
		      || (PROPER_FUNCTION_NAME && whitespaces[METHOD_NAME].name !== METHOD_NAME);
		  });
		};
		return stringTrimForced;
	}

	var hasRequiredEs_string_trim;

	function requireEs_string_trim () {
		if (hasRequiredEs_string_trim) return es_string_trim;
		hasRequiredEs_string_trim = 1;
		var $ = require_export();
		var $trim = requireStringTrim().trim;
		var forcedStringTrimMethod = requireStringTrimForced();

		// `String.prototype.trim` method
		// https://tc39.es/ecma262/#sec-string.prototype.trim
		$({ target: 'String', proto: true, forced: forcedStringTrimMethod('trim') }, {
		  trim: function trim() {
		    return $trim(this);
		  }
		});
		return es_string_trim;
	}

	requireEs_string_trim();

	var es_array_flat = {};

	var hasRequiredEs_array_flat;

	function requireEs_array_flat () {
		if (hasRequiredEs_array_flat) return es_array_flat;
		hasRequiredEs_array_flat = 1;
		var $ = require_export();
		var flattenIntoArray = requireFlattenIntoArray();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var arraySpeciesCreate = requireArraySpeciesCreate();

		// `Array.prototype.flat` method
		// https://tc39.es/ecma262/#sec-array.prototype.flat
		$({ target: 'Array', proto: true }, {
		  flat: function flat(/* depthArg = 1 */) {
		    var depthArg = arguments.length ? arguments[0] : undefined;
		    var O = toObject(this);
		    var sourceLen = lengthOfArrayLike(O);
		    var A = arraySpeciesCreate(O, 0);
		    A.length = flattenIntoArray(A, O, O, sourceLen, 0, depthArg === undefined ? 1 : toIntegerOrInfinity(depthArg));
		    return A;
		  }
		});
		return es_array_flat;
	}

	requireEs_array_flat();

	var es_array_unscopables_flat = {};

	var hasRequiredEs_array_unscopables_flat;

	function requireEs_array_unscopables_flat () {
		if (hasRequiredEs_array_unscopables_flat) return es_array_unscopables_flat;
		hasRequiredEs_array_unscopables_flat = 1;
		// this method was added to unscopables after implementation
		// in popular engines, so it's moved to a separate module
		var addToUnscopables = requireAddToUnscopables();

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables('flat');
		return es_array_unscopables_flat;
	}

	requireEs_array_unscopables_flat();

	var es_json_stringify = {};

	var getJsonReplacerFunction;
	var hasRequiredGetJsonReplacerFunction;

	function requireGetJsonReplacerFunction () {
		if (hasRequiredGetJsonReplacerFunction) return getJsonReplacerFunction;
		hasRequiredGetJsonReplacerFunction = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var isArray = requireIsArray();
		var isCallable = requireIsCallable();
		var classof = requireClassofRaw();
		var toString = requireToString();

		var push = uncurryThis([].push);

		getJsonReplacerFunction = function (replacer) {
		  if (isCallable(replacer)) return replacer;
		  if (!isArray(replacer)) return;
		  var rawLength = replacer.length;
		  var keys = [];
		  for (var i = 0; i < rawLength; i++) {
		    var element = replacer[i];
		    if (typeof element == 'string') push(keys, element);
		    else if (typeof element == 'number' || classof(element) === 'Number' || classof(element) === 'String') push(keys, toString(element));
		  }
		  var keysLength = keys.length;
		  var root = true;
		  return function (key, value) {
		    if (root) {
		      root = false;
		      return value;
		    }
		    if (isArray(this)) return value;
		    for (var j = 0; j < keysLength; j++) if (keys[j] === key) return value;
		  };
		};
		return getJsonReplacerFunction;
	}

	var hasRequiredEs_json_stringify;

	function requireEs_json_stringify () {
		if (hasRequiredEs_json_stringify) return es_json_stringify;
		hasRequiredEs_json_stringify = 1;
		var $ = require_export();
		var getBuiltIn = requireGetBuiltIn();
		var apply = requireFunctionApply();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var isSymbol = requireIsSymbol();
		var arraySlice = requireArraySlice();
		var getReplacerFunction = requireGetJsonReplacerFunction();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();

		var $String = String;
		var $stringify = getBuiltIn('JSON', 'stringify');
		var exec = uncurryThis(/./.exec);
		var charAt = uncurryThis(''.charAt);
		var charCodeAt = uncurryThis(''.charCodeAt);
		var replace = uncurryThis(''.replace);
		var numberToString = uncurryThis(1.1.toString);

		var tester = /[\uD800-\uDFFF]/g;
		var low = /^[\uD800-\uDBFF]$/;
		var hi = /^[\uDC00-\uDFFF]$/;

		var WRONG_SYMBOLS_CONVERSION = !NATIVE_SYMBOL || fails(function () {
		  var symbol = getBuiltIn('Symbol')('stringify detection');
		  // MS Edge converts symbol values to JSON as {}
		  return $stringify([symbol]) !== '[null]'
		    // WebKit converts symbol values to JSON as null
		    || $stringify({ a: symbol }) !== '{}'
		    // V8 throws on boxed symbols
		    || $stringify(Object(symbol)) !== '{}';
		});

		// https://github.com/tc39/proposal-well-formed-stringify
		var ILL_FORMED_UNICODE = fails(function () {
		  return $stringify('\uDF06\uD834') !== '"\\udf06\\ud834"'
		    || $stringify('\uDEAD') !== '"\\udead"';
		});

		var stringifyWithSymbolsFix = function (it, replacer) {
		  var args = arraySlice(arguments);
		  var $replacer = getReplacerFunction(replacer);
		  if (!isCallable($replacer) && (it === undefined || isSymbol(it))) return; // IE8 returns string on undefined
		  args[1] = function (key, value) {
		    // some old implementations (like WebKit) could pass numbers as keys
		    if (isCallable($replacer)) value = call($replacer, this, $String(key), value);
		    if (!isSymbol(value)) return value;
		  };
		  return apply($stringify, null, args);
		};

		var fixIllFormed = function (match, offset, string) {
		  var prev = charAt(string, offset - 1);
		  var next = charAt(string, offset + 1);
		  if ((exec(low, match) && !exec(hi, next)) || (exec(hi, match) && !exec(low, prev))) {
		    return '\\u' + numberToString(charCodeAt(match, 0), 16);
		  } return match;
		};

		if ($stringify) {
		  // `JSON.stringify` method
		  // https://tc39.es/ecma262/#sec-json.stringify
		  $({ target: 'JSON', stat: true, arity: 3, forced: WRONG_SYMBOLS_CONVERSION || ILL_FORMED_UNICODE }, {
		    // eslint-disable-next-line no-unused-vars -- required for `.length`
		    stringify: function stringify(it, replacer, space) {
		      var args = arraySlice(arguments);
		      var result = apply(WRONG_SYMBOLS_CONVERSION ? stringifyWithSymbolsFix : $stringify, null, args);
		      return ILL_FORMED_UNICODE && typeof result == 'string' ? replace(result, tester, fixIllFormed) : result;
		    }
		  });
		}
		return es_json_stringify;
	}

	requireEs_json_stringify();

	const _logger$r = new Logger("react-util");

	/**
	 * Gets the page's view of an object.
	 *
	 * React keeps its data in expando properties of the page's DOM nodes. When
	 * Tampermonkey runs this script in an isolated world (Firefox), those are only
	 * visible through `wrappedJSObject`.
	 */
	function pageView(object) {
	  var _object$wrappedJSObje;
	  // @ts-ignore
	  return (_object$wrappedJSObje = object === null || object === void 0 ? void 0 : object.wrappedJSObject) !== null && _object$wrappedJSObje !== void 0 ? _object$wrappedJSObje : object;
	}

	/**
	 * Gets React's internal node of an element (null as long as it is not hydrated).
	 */
	function getFiber(element) {
	  const el = pageView(element);
	  const key = Object.keys(el).find(k => k.startsWith("__reactFiber$"));
	  return key ? el[key] : null;
	}
	function reactPropExists(element, propName) {
	  element = pageView(element);
	  const key = Object.keys(element).find(e => e.startsWith("__reactProps"));
	  if (!key) _logger$r.error("Element has no react props: ", element);
	  const reactProps = element[key];
	  return _getReactPropByName(reactProps, propName)[0];
	}

	/**
	 * Gets the current root fiber of the react app.
	 *
	 * Supports both react's legacy root (`_reactRootContainer`) and
	 * the root created by `createRoot` (React 18+, `__reactContainer$<random>`), which x.com uses now.
	 * @returns the root fiber, or null if it couldn't be found
	 */
	function getRootFiber() {
	  var _root$_reactRootConta, _hostRoot$stateNode$c, _hostRoot$stateNode;
	  const root = pageView(document.querySelector("#react-root"));
	  if (!root) return null;

	  // @ts-ignore
	  const legacyRoot = (_root$_reactRootConta = root._reactRootContainer) === null || _root$_reactRootConta === void 0 || (_root$_reactRootConta = _root$_reactRootConta._internalRoot) === null || _root$_reactRootConta === void 0 ? void 0 : _root$_reactRootConta.current;
	  if (legacyRoot) return legacyRoot;

	  // the container keeps the host root fiber it was created with. react swaps that fiber
	  // with its alternate on every commit, so go through the fiber root to get the current one
	  const key = Object.keys(root).find(e => e.startsWith("__reactContainer$"));
	  const hostRoot = key ? root[key] : null;
	  return (_hostRoot$stateNode$c = hostRoot === null || hostRoot === void 0 || (_hostRoot$stateNode = hostRoot.stateNode) === null || _hostRoot$stateNode === void 0 ? void 0 : _hostRoot$stateNode.current) !== null && _hostRoot$stateNode$c !== void 0 ? _hostRoot$stateNode$c : hostRoot;
	}
	function* recursiveComponents2(instance, element) {
	  if (instance.stateNode == element) yield instance;
	  if (instance.sibling) yield* recursiveComponents2(instance.sibling, element);
	  if (instance.child) yield* recursiveComponents2(instance.child, element);
	}
	function getReactPropByName(element, propName) {
	  let quiet = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
	  element = pageView(element);
	  const key = Object.keys(element).find(e => e.startsWith("__reactProps"));
	  if (!key) {
	    if (!quiet) _logger$r.error("Element has no react props: ", element);
	    return null;
	  }
	  const root = getRootFiber();
	  if (!root) {
	    if (!quiet) _logger$r.error("couldn't find the react root");
	    return null;
	  }
	  let result = [false, null];
	  for (let component of recursiveComponents2(root, element)) {
	    result = _getReactPropByName(component.pendingProps, propName);
	    if (result[0]) break;
	    result = _getReactPropByName(component.props || [], propName);
	    if (result[0]) break;
	  }
	  if (!result[0] && !quiet) _logger$r.error("Error getting react prop \"".concat(propName, "\" from element: "), element);
	  return toScriptData(result[1]);
	}

	/**
	 * Copies data read from the page into this script's world.
	 *
	 * In an isolated world (see pageView), Firefox refuses many operations on page
	 * objects (e.g. array methods or concat calling back into this script), so
	 * plain data like tweets and users is copied. Functions are kept as they are.
	 */
	function toScriptData(data) {
	  // @ts-ignore
	  if (!document.wrappedJSObject || data == null || typeof data != "object") return data;
	  try {
	    return JSON.parse(JSON.stringify(data));
	  } catch (e) {
	    _logger$r.warn("couldn't copy page data", e);
	    return data;
	  }
	}
	function getRootReactPropByName(propName) {
	  var _getRootFiber;
	  let quiet = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
	  const root = document.querySelector("#react-root");
	  const component = (_getRootFiber = getRootFiber()) === null || _getRootFiber === void 0 ? void 0 : _getRootFiber.child;
	  if (!component) {
	    if (!quiet) _logger$r.error("Error getting react prop \"".concat(propName, "\": couldn't find the react root"));
	    return null;
	  }
	  let result = [false, null];
	  result = _getReactPropByName(component.pendingProps, propName);
	  if (!result[0]) result = _getReactPropByName(component.props || [], propName);
	  if (!result[0] && !quiet) _logger$r.error("Error getting react prop \"".concat(propName, "\" from element:"), root, component);
	  return result[1];
	}
	function _getReactPropByName(reactProps, propName) {
	  const emptyResult = [false, null];
	  if (!reactProps) return emptyResult;
	  if (Object.keys(reactProps).includes(propName)) return [true, reactProps[propName]];
	  if (!reactProps.children || typeof reactProps.children == "function") return emptyResult;
	  if (!Array.isArray(reactProps.children)) return _getReactPropByName(reactProps.children.props, propName);

	  // Array.from: the children may be a page array (see pageView), whose own
	  // methods can't call back into this script
	  for (let e of Array.from(reactProps.children).flat().filter(e => !!e)) {
	    const result = _getReactPropByName(e.props, propName);
	    if (result[0]) return result;
	  }
	  return emptyResult;
	}

	const _logger$q = new Logger("tweet");

	/**
	 * Gets the tweet id of a given tweet article element.
	 * @returns the if of the tweet or null if an error occurred
	 */
	function getTweetPageId() {
	  // on tweet page
	  if (document.body.dataset.pageType == "tweet") return location.pathname.replace(/.*\/status\/(\d+)/, "$1");

	  // error
	  _logger$q.error("Not on a tweet page");
	  return null;
	}
	function getTweetData(element) {
	  var tweet = getReactPropByName(element, "tweet");
	  if (tweet) return tweet;
	  _logger$q.error("Error getting tweet data from react props for element: ", element);
	  return null;
	}

	/**
	 * Re-adds the source label to tweets.
	 */
	function addSourceLabel() {
	  let tweetId = getTweetPageId();
	  waitForElements("[data-testid=tweet][tabindex=\"-1\"] [href*=\"".concat(tweetId, "\"] time"), element => {
	    var _element$parentElemen;
	    const tweet = getTweetData(element.closest("[data-testid=tweet]"));
	    if (!(tweet !== null && tweet !== void 0 && tweet.source)) {
	      _logger$q.warn("tweet with id ".concat(tweetId, " has no source label."));
	      return;
	    }
	    (_element$parentElemen = element.parentElement) === null || _element$parentElemen === void 0 || _element$parentElemen.insertAdjacentHTML("afterend", /*html*/"\n            <span class=\"gt2-tweet-source\">".concat(tweet.source, "</span>"));
	  });
	}

	/**
	 * Labels the "More Tweets" timeline elements for optional hiding.
	 */
	function labelMoreTweetsElement() {
	  let moreTweetsLocalized = getLocalizedString("moreTweets").trim();
	  waitForElements("[data-testid=cellInnerDiv] h2 span", header => {
	    if (header.innerText.match(moreTweetsLocalized)) {
	      _logger$q.debug("found more tweets header, adding label");
	      header.closest("[data-testid=cellInnerDiv]").classList.add("gt2-timeline-elem-more-tweets-header");
	    }
	  });
	}

	/**
	 * Scrolls up to make up for the added navbar height.
	 */
	function scrollTweetUp(amount) {
	  waitForElements("[data-testid=tweet][tabindex=\"-1\"] > :nth-child(1)", () => {
	    window.scroll(0, window.scrollY - amount);
	    _logger$q.debug("scrolled up ".concat(amount, "px to make up for the added navbar height"));
	  });
	}

	const _logger$p = new Logger("util", "font");

	/** Generic font families, which must not be quoted. */
	const GENERIC_FAMILIES = ["serif", "sans-serif", "monospace", "cursive", "fantasy", "math", "emoji", "fangsong", "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded"];

	/** The widest outline in px; text is hard to read with a wider one. */
	const MAX_STROKE = 2;

	/**
	 * Gets a CSS font-family list from the names entered in the settings.
	 * Names are quoted, because some are not valid without quotes ("M PLUS 1p").
	 * @param names the names, separated by commas
	 * @returns the list, or an empty string if there is no name
	 */
	function getFontFamily(names) {
	  return names.split(",").map(name => name.replace(/["'\\;{}]/g, "").trim()).filter(name => name.length > 0).map(name => GENERIC_FAMILIES.includes(name.toLowerCase()) ? name : "\"".concat(name, "\"")).join(", ");
	}

	/**
	 * Puts the chosen font on <html>, where the stylesheets read it (style/common/font-setting.scss).
	 * Cheap and idempotent, so that the new UI can restore it when the app renders <html> again.
	 * @option font
	 */
	function applyFont() {
	  const root = document.documentElement;
	  const font = Settings.get("font");
	  if (root.getAttribute("data-gt2-font") != font) {
	    root.setAttribute("data-gt2-font", font);
	    _logger$p.debug("set font to \"".concat(font, "\""));
	  }
	  const custom = font == "custom" ? getFontFamily(Settings.get("fontOverrideValue")) : "";
	  if (root.style.getPropertyValue("--font-family-custom") != custom) {
	    if (custom) root.style.setProperty("--font-family-custom", custom);else root.style.removeProperty("--font-family-custom");
	  }

	  // @option fontStroke
	  const width = parseFloat(Settings.get("fontStrokeValue"));
	  const stroke = "".concat(Math.min(Math.max(width || 0, 0), MAX_STROKE), "px");
	  if (root.style.getPropertyValue("--font-stroke") != stroke) root.style.setProperty("--font-stroke", stroke);
	}

	/**
	 * Applies the chosen font now and whenever the setting changes.
	 * @option font
	 */
	function initializeFont() {
	  applyFont();
	  Settings.onChange(key => {
	    if (key == "font" || key == "fontOverrideValue" || key == "fontStrokeValue") applyFont();
	  });
	}

	/**
	 * Puts the entered width of the main column on <html>, where the stylesheets read it
	 * (style/common/main-width.scss). Cheap and idempotent, so that the new UI can restore it
	 * when the app renders <html> again.
	 * @option widerMain
	 */
	function applyMainWidth() {
	  const root = document.documentElement;
	  const entered = parseFloat(Settings.get("widerMainWidth")) || MIN_MAIN_WIDTH;
	  const width = "".concat(Math.min(Math.max(entered, MIN_MAIN_WIDTH), MAX_MAIN_WIDTH), "px");
	  if (root.style.getPropertyValue("--gt2-wider-main-width") != width) root.style.setProperty("--gt2-wider-main-width", width);
	}

	/**
	 * Applies the entered width now and whenever it changes.
	 * @option widerMain
	 */
	function initializeMainWidth() {
	  applyMainWidth();
	  Settings.onChange(key => {
	    if (key == "widerMainWidth") applyMainWidth();
	  });
	}

	var web_queueMicrotask = {};

	var environmentIsIos;
	var hasRequiredEnvironmentIsIos;

	function requireEnvironmentIsIos () {
		if (hasRequiredEnvironmentIsIos) return environmentIsIos;
		hasRequiredEnvironmentIsIos = 1;
		var userAgent = requireEnvironmentUserAgent();

		// eslint-disable-next-line redos/no-vulnerable -- safe
		environmentIsIos = /(?:ipad|iphone|ipod).*applewebkit/i.test(userAgent);
		return environmentIsIos;
	}

	var task;
	var hasRequiredTask;

	function requireTask () {
		if (hasRequiredTask) return task;
		hasRequiredTask = 1;
		var globalThis = requireGlobalThis();
		var apply = requireFunctionApply();
		var bind = requireFunctionBindContext();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var fails = requireFails();
		var html = requireHtml();
		var arraySlice = requireArraySlice();
		var createElement = requireDocumentCreateElement();
		var validateArgumentsLength = requireValidateArgumentsLength();
		var IS_IOS = requireEnvironmentIsIos();
		var IS_NODE = requireEnvironmentIsNode();

		var set = globalThis.setImmediate;
		var clear = globalThis.clearImmediate;
		var process = globalThis.process;
		var Dispatch = globalThis.Dispatch;
		var Function = globalThis.Function;
		var MessageChannel = globalThis.MessageChannel;
		var String = globalThis.String;
		var counter = 0;
		var queue = {};
		var ONREADYSTATECHANGE = 'onreadystatechange';
		var $location, defer, channel, port;

		fails(function () {
		  // Deno throws a ReferenceError on `location` access without `--location` flag
		  $location = globalThis.location;
		});

		var run = function (id) {
		  if (hasOwn(queue, id)) {
		    var fn = queue[id];
		    delete queue[id];
		    fn();
		  }
		};

		var runner = function (id) {
		  return function () {
		    run(id);
		  };
		};

		var eventListener = function (event) {
		  run(event.data);
		};

		var globalPostMessageDefer = function (id) {
		  // old engines have not location.origin
		  globalThis.postMessage(String(id), $location.protocol + '//' + $location.host);
		};

		// Node.js 0.9+ & IE10+ has setImmediate, otherwise:
		if (!set || !clear) {
		  set = function setImmediate(handler) {
		    validateArgumentsLength(arguments.length, 1);
		    var fn = isCallable(handler) ? handler : Function(handler);
		    var args = arraySlice(arguments, 1);
		    queue[++counter] = function () {
		      apply(fn, undefined, args);
		    };
		    defer(counter);
		    return counter;
		  };
		  clear = function clearImmediate(id) {
		    delete queue[id];
		  };
		  // Node.js 0.8-
		  if (IS_NODE) {
		    defer = function (id) {
		      process.nextTick(runner(id));
		    };
		  // Sphere (JS game engine) Dispatch API
		  } else if (Dispatch && Dispatch.now) {
		    defer = function (id) {
		      Dispatch.now(runner(id));
		    };
		  // Browsers with MessageChannel, includes WebWorkers
		  // except iOS - https://github.com/zloirock/core-js/issues/624
		  } else if (MessageChannel && !IS_IOS) {
		    channel = new MessageChannel();
		    port = channel.port2;
		    channel.port1.onmessage = eventListener;
		    defer = bind(port.postMessage, port);
		  // Browsers with postMessage, skip WebWorkers
		  // IE8 has postMessage, but it's sync & typeof its postMessage is 'object'
		  } else if (
		    globalThis.addEventListener &&
		    isCallable(globalThis.postMessage) &&
		    !globalThis.importScripts &&
		    $location && $location.protocol !== 'file:' &&
		    !fails(globalPostMessageDefer)
		  ) {
		    defer = globalPostMessageDefer;
		    globalThis.addEventListener('message', eventListener, false);
		  // IE8-
		  } else if (ONREADYSTATECHANGE in createElement('script')) {
		    defer = function (id) {
		      html.appendChild(createElement('script'))[ONREADYSTATECHANGE] = function () {
		        html.removeChild(this);
		        run(id);
		      };
		    };
		  // Rest old browsers
		  } else {
		    defer = function (id) {
		      setTimeout(runner(id), 0);
		    };
		  }
		}

		task = {
		  set: set,
		  clear: clear
		};
		return task;
	}

	var queue;
	var hasRequiredQueue;

	function requireQueue () {
		if (hasRequiredQueue) return queue;
		hasRequiredQueue = 1;
		var Queue = function () {
		  this.head = null;
		  this.tail = null;
		};

		Queue.prototype = {
		  add: function (item) {
		    var entry = { item: item, next: null };
		    var tail = this.tail;
		    if (tail) tail.next = entry;
		    else this.head = entry;
		    this.tail = entry;
		  },
		  get: function () {
		    var entry = this.head;
		    if (entry) {
		      var next = this.head = entry.next;
		      if (next === null) this.tail = null;
		      return entry.item;
		    }
		  }
		};

		queue = Queue;
		return queue;
	}

	var environmentIsIosPebble;
	var hasRequiredEnvironmentIsIosPebble;

	function requireEnvironmentIsIosPebble () {
		if (hasRequiredEnvironmentIsIosPebble) return environmentIsIosPebble;
		hasRequiredEnvironmentIsIosPebble = 1;
		var userAgent = requireEnvironmentUserAgent();

		environmentIsIosPebble = /ipad|iphone|ipod/i.test(userAgent) && typeof Pebble != 'undefined';
		return environmentIsIosPebble;
	}

	var environmentIsWebosWebkit;
	var hasRequiredEnvironmentIsWebosWebkit;

	function requireEnvironmentIsWebosWebkit () {
		if (hasRequiredEnvironmentIsWebosWebkit) return environmentIsWebosWebkit;
		hasRequiredEnvironmentIsWebosWebkit = 1;
		var userAgent = requireEnvironmentUserAgent();

		environmentIsWebosWebkit = /web0s(?!.*chrome)/i.test(userAgent);
		return environmentIsWebosWebkit;
	}

	var microtask_1;
	var hasRequiredMicrotask;

	function requireMicrotask () {
		if (hasRequiredMicrotask) return microtask_1;
		hasRequiredMicrotask = 1;
		var globalThis = requireGlobalThis();
		var safeGetBuiltIn = requireSafeGetBuiltIn();
		var bind = requireFunctionBindContext();
		var macrotask = requireTask().set;
		var Queue = requireQueue();
		var IS_IOS = requireEnvironmentIsIos();
		var IS_IOS_PEBBLE = requireEnvironmentIsIosPebble();
		var IS_WEBOS_WEBKIT = requireEnvironmentIsWebosWebkit();
		var IS_NODE = requireEnvironmentIsNode();

		var MutationObserver = globalThis.MutationObserver || globalThis.WebKitMutationObserver;
		var document = globalThis.document;
		var process = globalThis.process;
		var Promise = globalThis.Promise;
		var microtask = safeGetBuiltIn('queueMicrotask');
		var notify, toggle, node, promise, then;

		// modern engines have queueMicrotask method
		if (!microtask) {
		  var queue = new Queue();

		  var flush = function () {
		    var parent, fn;
		    if (IS_NODE && (parent = process.domain)) parent.exit();
		    while (fn = queue.get()) try {
		      fn();
		    } catch (error) {
		      if (queue.head) notify();
		      throw error;
		    }
		    if (parent) parent.enter();
		  };

		  // browsers with MutationObserver, except iOS - https://github.com/zloirock/core-js/issues/339
		  // also except WebOS Webkit https://github.com/zloirock/core-js/issues/898
		  if (!IS_IOS && !IS_NODE && !IS_WEBOS_WEBKIT && MutationObserver && document) {
		    toggle = true;
		    node = document.createTextNode('');
		    new MutationObserver(flush).observe(node, { characterData: true });
		    notify = function () {
		      node.data = toggle = !toggle;
		    };
		  // environments with maybe non-completely correct, but existent Promise
		  } else if (!IS_IOS_PEBBLE && Promise && Promise.resolve) {
		    // Promise.resolve without an argument throws an error in LG WebOS 2
		    promise = Promise.resolve(undefined);
		    // workaround of WebKit ~ iOS Safari 10.1 bug
		    promise.constructor = Promise;
		    then = bind(promise.then, promise);
		    notify = function () {
		      then(flush);
		    };
		  // Node.js without promises
		  } else if (IS_NODE) {
		    notify = function () {
		      process.nextTick(flush);
		    };
		  // for other environments - macrotask based on:
		  // - setImmediate
		  // - MessageChannel
		  // - window.postMessage
		  // - onreadystatechange
		  // - setTimeout
		  } else {
		    // `webpack` dev server bug on IE global methods - use bind(fn, global)
		    macrotask = bind(macrotask, globalThis);
		    notify = function () {
		      macrotask(flush);
		    };
		  }

		  microtask = function (fn) {
		    if (!queue.head) notify();
		    queue.add(fn);
		  };
		}

		microtask_1 = microtask;
		return microtask_1;
	}

	var hasRequiredWeb_queueMicrotask;

	function requireWeb_queueMicrotask () {
		if (hasRequiredWeb_queueMicrotask) return web_queueMicrotask;
		hasRequiredWeb_queueMicrotask = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var microtask = requireMicrotask();
		var aCallable = requireACallable();
		var validateArgumentsLength = requireValidateArgumentsLength();
		var fails = requireFails();
		var DESCRIPTORS = requireDescriptors();

		// Bun ~ 1.0.30 bug
		// https://github.com/oven-sh/bun/issues/9249
		var WRONG_ARITY = fails(function () {
		  // getOwnPropertyDescriptor for prevent experimental warning in Node 11
		  // eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		  return DESCRIPTORS && Object.getOwnPropertyDescriptor(globalThis, 'queueMicrotask').value.length !== 1;
		});

		// `queueMicrotask` method
		// https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#dom-queuemicrotask
		$({ global: true, enumerable: true, dontCallGetSet: true, forced: WRONG_ARITY }, {
		  queueMicrotask: function queueMicrotask(fn) {
		    validateArgumentsLength(arguments.length, 1);
		    microtask(aCallable(fn));
		  }
		});
		return web_queueMicrotask;
	}

	requireWeb_queueMicrotask();

	const _logger$o = new Logger("new-ui", "keep-alive");
	const _tasks = [];
	let _scheduled = false;
	let _observer = null;

	/**
	 * Registers a task that restores something the app may have removed.
	 *
	 * The new web app is server rendered and hydrated afterwards. When hydration
	 * does not match, the app renders the whole document again, which removes
	 * classes on <html>, injected stylesheets and injected elements. Every task
	 * runs once right away and again (batched) after any change to the document,
	 * so it has to be cheap and idempotent.
	 * @param task the task
	 */
	function keepAlive(task) {
	  _tasks.push(task);
	  runTask(task);
	  if (!_observer) {
	    _observer = new MutationObserver(schedule);
	    _observer.observe(document, {
	      childList: true,
	      subtree: true,
	      attributes: true,
	      attributeFilter: ["class"]
	    });
	  }
	}
	function schedule() {
	  if (_scheduled) return;
	  _scheduled = true;
	  queueMicrotask(() => {
	    _scheduled = false;
	    _tasks.forEach(runTask);
	  });
	}
	function runTask(task) {
	  try {
	    task();
	  } catch (e) {
	    _logger$o.error(e);
	  }
	}

	var NotificationsActiveSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M12 2C7.93 2 4.51 5.02 4 9.05L2.87 18H7.1c.46 2.28 2.48 4 4.9 4s4.44-1.72 4.9-4h4.24l-.64-5h-2.02l.38 3H5.13l.85-6.7C6.36 6.27 8.94 4 12 4V2zm0 18c-1.31 0-2.42-.83-2.83-2h5.66c-.41 1.17-1.52 2-2.83 2zm.3-12.29l1.41-1.42 1.76 1.76 4.29-4.72 1.48 1.34-5.7 6.28-3.24-3.24z\"/>\n    </g>\n</svg>\n";

	var NotificationAddSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M22 5v2h-3v3h-2V7h-3V5h3V2h2v3h3zm-.86 13h-4.241c-.464 2.281-2.482 4-4.899 4s-4.435-1.719-4.899-4H2.87L4 9.05C4.51 5.02 7.93 2 12 2v2C8.94 4 6.36 6.27 5.98 9.3L5.13 16h13.73l-.38-3h2.02l.64 5zm-6.323 0H9.183c.412 1.164 1.51 2 2.817 2s2.405-.836 2.817-2z\"/>\n    </g>\n</svg>\n";

	const _logger$n = new Logger("style");

	/**
	 * Entry function for all style adjustments.
	 */
	function initializeStyle() {
	  // user color
	  waitForElements("header [href=\"/compose/post\"], header [href=\"/compose/tweet\"]", e => {
	    let bgColor = getComputedStyle(e).backgroundColor.replace(/rgb\((.*)\)/, "$1");
	    // X now renders the post button near-black/white (e.g. 15, 20, 25): keep the default blue for grayish colors
	    let [r, g, b, a] = bgColor.replace(/rgba\((.*)\)/, "$1").split(",").map(v => parseFloat(v));
	    if (Math.max(r, g, b) - Math.min(r, g, b) < 40 || a === 0) {
	      _logger$n.debug("ignored neutral accent color \"".concat(bgColor, "\""));
	      return;
	    }
	    document.documentElement.style.setProperty("--color-raw-accent-normal", bgColor);
	    _logger$n.debug("set --color-raw-accent-normal to \"".concat(bgColor, "\""));
	  }, {
	    waitOnce: false
	  });

	  // font size
	  watchForElementChanges("html[style*=\"font-size\"]", e => {
	    let fontSize = e.style.fontSize;
	    let fontSizeCurrent = document.documentElement.style.getPropertyValue("--font-size");
	    if (fontSize != fontSizeCurrent) {
	      document.documentElement.style.setProperty("--font-size", fontSize);
	      _logger$n.debug("set --font-size to \"".concat(fontSize, "\""));
	    }
	  });

	  // theme from last time
	  setTheme(GM_getValue(GM_KEYS.THEME, "dim"));

	  // theme current
	  if (isLoggedIn()) {
	    waitForElements("[data-testid=\"DMDrawerHeader\"] h2 span", homeSpan => {
	      getComputedStyle(homeSpan).color;
	      getComputedStyle(document.body).backgroundColor;
	    }, {
	      waitOnce: false
	    });
	  }

	  // not logged in
	  else {
	    if (document.cookie.match(/night_mode=1/)) ;else if (document.cookie.match(/night_mode=2/)) ;else ;
	  }

	  // scrollbar width
	  let scrollbarWidth = getScrollbarWidth();
	  document.documentElement.style.setProperty("--scrollbar-width", "".concat(scrollbarWidth, "px"));
	  _logger$n.debug("set --scrollbar-width to \"".concat(scrollbarWidth, "px\""));

	  // @option font
	  initializeFont();

	  // @option widerMain
	  initializeMainWidth();

	  // @option colorOverride
	  if (Settings.get("colorOverride")) {
	    let colorOverride = Settings.get("colorOverrideValue");
	    document.documentElement.style.setProperty("--color-raw-accent-override", colorOverride);
	    _logger$n.debug("set --color-raw-accent-override to \"".concat(colorOverride, "\""));
	  }

	  // add stylesheet
	  GM_addStyle(GM_getResourceText(RESOURCE.CSS)).classList.add("gt2-style");
	  _logger$n.debug("added stylesheet");

	  // additional rules
	  setAdditionalStyleRules();
	}

	/**
	 * Get the current scrollbar width.
	 * Reference: https://stackoverflow.com/q/8079187
	 * @returns the width of the scrollbar
	 */
	function getScrollbarWidth() {
	  if (document.documentElement.dataset.hasOwnProperty("minimalscrollbar")) {
	    return 0;
	  }
	  let div = document.createElement("div");
	  div.style.setProperty("overflow-x", "hidden");
	  div.style.setProperty("overflow-y", "scroll");
	  div.style.setProperty("position", "absolute");
	  div.style.setProperty("top", "-100px");
	  document.body.appendChild(div);
	  let out = div.offsetWidth - div.clientWidth;
	  document.body.removeChild(div);
	  return out;
	}

	/**
	 * Sets a theme.
	 * @param theme theme to set
	 */
	function setTheme(theme) {
	  // TODO not needed anymore except for high contrast cases
	  // document.documentElement.dataset.theme = theme
	  // _logger.debug(`set theme to ${theme}`)
	  // GM_setValue(GM_KEYS.THEME, theme)
	}

	/**
	 * Hides follow suggestions.
	 * @option hideFollowSuggestions
	 */
	function hideFollowSuggestions() {
	  // helper function
	  function hideFromTimeline(div) {
	    if (!div) return div;
	    if (div.previousElementSibling) {
	      div = div.previousElementSibling;
	      if (div.querySelector("article")) return;
	      div.classList.add("gt2-hidden");
	    } else {
	      // if (window.scrollY < 500) return
	      setTimeout(() => {
	        div = hideFromTimeline(div);
	      }, 100);
	    }
	    return div;
	  }
	  const links = ["connect_people", "topics/picker", "lists/suggested"].map(e => "[href^=\"/i/".concat(e, "\"]"));
	  const selector = links.map(e => "[data-testid=primaryColumn] section ".concat(e)).join(", ");
	  waitForElements(selector, e => {
	    var _div, _div2;
	    const type = Math.pow(2, links.findIndex(link => e.matches(link)));
	    // users between the tweets of a profile belong to the profile page, like on the new UI
	    const selection = type == 1 && document.body.dataset.pageType == "profile" ? Settings.get("hideFollowSuggestionsProfileSel") : Settings.get("hideFollowSuggestionsTimelineSel");
	    if (!Settings.get("hideFollowSuggestions") || !(selection & type)) return;
	    let div = e.closest("[data-testid=cellInnerDiv]");
	    (_div = div) === null || _div === void 0 || (_div = _div.classList) === null || _div === void 0 || _div.add("gt2-hidden");
	    if ((_div2 = div) !== null && _div2 !== void 0 && (_div2 = _div2.nextElementSibling) !== null && _div2 !== void 0 && _div2.querySelector("div > div:empty")) {
	      div.nextElementSibling.classList.add("gt2-hidden");
	    }
	    for (let i = 0; i < 6; i++) {
	      div = hideFromTimeline(div);
	    }
	  }, {
	    waitOnce: false
	  });

	  // profile page (Who to follow / Suggested)
	  waitForElements("a[href$=\"/header_photo\"] ~ [style=\"\"] aside [data-testid=UserCell]:nth-child(1)", e => {
	    if (Settings.get("hideFollowSuggestions") && (Settings.get("hideFollowSuggestionsProfileSel") & 1) == 1) e.closest("[style=\"\"]").classList.add("gt2-hidden");
	  }, {
	    waitOnce: false
	  });
	}

	/** The icon on the cover of media with content warnings. */
	const COVER_ICON = "[d^=\"M3.693 21.707l-1.414-1.414 2.429-2.429c-2.479-2.421-3.606-5.376-3.658-5.513l-.131-.\"]";

	/**
	 * Shows media with content warnings.
	 * @option showMediaWithContentWarnings
	 */
	function showMediaWithContentWarnings() {
	  const selector = "\n        [data-testid=tweet] [href^=\"/\"][href*=\"/photo/1\"] [data-testid=tweetPhoto],\n        [data-testid=tweet] [data-testid=previewInterstitial]";
	  waitForElements(selector, e => {
	    // all types: done by css
	    if (!Settings.get("showMediaWithContentWarnings") || Settings.get("showMediaWithContentWarningsSel") == 7) return;
	    let tweetArticle = e.closest("[data-testid=tweet]");
	    let opt = Settings.get("showMediaWithContentWarningsSel");
	    if (tweetArticle.querySelector(COVER_ICON)) {
	      const tweet = getTweetData(tweetArticle);
	      if (!tweet) return;

	      // the hidden media may also belong to the quoted tweet
	      const media = [tweet, tweet.quoted_status].flatMap(t => {
	        var _t$extended_entities$, _t$extended_entities;
	        return (_t$extended_entities$ = t === null || t === void 0 || (_t$extended_entities = t.extended_entities) === null || _t$extended_entities === void 0 ? void 0 : _t$extended_entities.media) !== null && _t$extended_entities$ !== void 0 ? _t$extended_entities$ : [];
	      });
	      let score = media.filter(e => e.hasOwnProperty("sensitive_media_warning")).map(m => {
	        return ["adult_content", "graphic_violence", "other"].reduce((p, c, i) => {
	          return p + (m.sensitive_media_warning[c] ? Math.pow(2, i) : 0);
	        }, 0);
	      }).reduce((p, c) => p | c, 0);
	      if (score == 0) return;
	      _logger$n.debug("got content warning. tweet id: ".concat(tweet.id_str, ", opt: ").concat(opt, " score: ").concat(score));
	      if ((score & opt) == score) {
	        tweetArticle.setAttribute("data-gt2-show-media", "1");
	      }
	    }
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Shows media with content warnings in the media tab of profiles and in the media viewer.
	 * These are not inside of a tweet element, so the covers are marked one by one.
	 * @option showMediaWithContentWarnings
	 */
	function showMediaWithContentWarningsOutsideTweets() {
	  keepAlive(() => {
	    const selected = Settings.get("showMediaWithContentWarnings") ? Settings.get("showMediaWithContentWarningsSel") : null;
	    for (const icon of Array.from(document.querySelectorAll("main li ".concat(COVER_ICON, ", [role=dialog] ").concat(COVER_ICON)))) {
	      var _cover;
	      if (icon.closest("[data-testid=tweet]")) continue;

	      // wrapper > (blurred media) + (cover with the icon)
	      let cover = icon.closest("svg");
	      for (let i = 0; i < 5 && cover && !cover.previousElementSibling; i++) cover = cover.parentElement;
	      if (!((_cover = cover) !== null && _cover !== void 0 && _cover.previousElementSibling)) continue;
	      let show = selected == 7;
	      if (selected != null && !show) {
	        var _icon$closest$querySe, _icon$closest, _href$match;
	        // the link of the item in the media tab, or the address of the viewer
	        const href = (_icon$closest$querySe = (_icon$closest = icon.closest("li")) === null || _icon$closest === void 0 || (_icon$closest = _icon$closest.querySelector("a[href*='/status/']")) === null || _icon$closest === void 0 ? void 0 : _icon$closest.getAttribute("href")) !== null && _icon$closest$querySe !== void 0 ? _icon$closest$querySe : location.pathname;
	        const score = getContentWarnings$1(icon, (_href$match = href.match(/\/status\/(\d+)/)) === null || _href$match === void 0 ? void 0 : _href$match[1]);
	        show = (score & selected) == score;
	      }
	      if (cover.parentElement.hasAttribute("data-gt2-show-covered-media") != show) cover.parentElement.toggleAttribute("data-gt2-show-covered-media", show);
	    }
	  });
	}

	/**
	 * Gets the content warnings of the media of a tweet from X's store, as a bit mask
	 * (1: adult content, 2: graphic violence, 4: other).
	 * @param element an element of the app
	 * @param tweetId the id of the tweet
	 */
	function getContentWarnings$1(element, tweetId) {
	  try {
	    var _fiber$memoizedProps$, _fiber, _fiber2, _store$getState$entit;
	    let fiber = getFiber(element.closest("svg"));
	    while (fiber && !((_fiber$memoizedProps = fiber.memoizedProps) !== null && _fiber$memoizedProps !== void 0 && (_fiber$memoizedProps = _fiber$memoizedProps.store) !== null && _fiber$memoizedProps !== void 0 && _fiber$memoizedProps.getState) && !((_fiber$memoizedProps2 = fiber.memoizedProps) !== null && _fiber$memoizedProps2 !== void 0 && (_fiber$memoizedProps2 = _fiber$memoizedProps2.value) !== null && _fiber$memoizedProps2 !== void 0 && (_fiber$memoizedProps2 = _fiber$memoizedProps2.store) !== null && _fiber$memoizedProps2 !== void 0 && _fiber$memoizedProps2.getState)) {
	      var _fiber$memoizedProps, _fiber$memoizedProps2;
	      fiber = fiber.return;
	    }
	    const store = (_fiber$memoizedProps$ = (_fiber = fiber) === null || _fiber === void 0 ? void 0 : _fiber.memoizedProps.store) !== null && _fiber$memoizedProps$ !== void 0 ? _fiber$memoizedProps$ : (_fiber2 = fiber) === null || _fiber2 === void 0 ? void 0 : _fiber2.memoizedProps.value.store;
	    const media = store === null || store === void 0 || (_store$getState$entit = store.getState().entities.tweets.entities[tweetId]) === null || _store$getState$entit === void 0 || (_store$getState$entit = _store$getState$entit.extended_entities) === null || _store$getState$entit === void 0 ? void 0 : _store$getState$entit.media;
	    let score = 0;
	    for (const {
	      sensitive_media_warning: warning
	    } of Array.from(media !== null && media !== void 0 ? media : [])) {
	      ["adult_content", "graphic_violence", "other"].forEach((name, i) => {
	        if (warning !== null && warning !== void 0 && warning[name]) score |= 1 << i;
	      });
	    }
	    // x.com calls media without a specific warning "sensitive content", too
	    return score || 4;
	  } catch (e) {
	    _logger$n.error("couldn't read the content warnings of the media", e);
	    return 7;
	  }
	}

	/**
	 * Sets additional style rules.
	 * Mostly based on user specified options.
	 */
	function setAdditionalStyleRules() {
	  // these check their settings themselves, so that changes work without a reload
	  hideFollowSuggestions();
	  showMediaWithContentWarnings();
	  showMediaWithContentWarningsOutsideTweets();

	  // @option colorOverride: ignore reply/like/retweet/share on tweets
	  waitForElements("[data-testid=tweet] [role=group] [role=button] *", e => {
	    e.setAttribute("data-gt2-color-override-ignore", "");
	  });

	  // @option colorOverride: ignore verified badge
	  waitForElements("path[d^=\"M22.5 12.5c0-1.58-.875\"]", e => {
	    e.closest("svg").setAttribute("data-gt2-color-override-ignore", "");
	  });

	  // @option colorOverride: ignore pickers at display settings page
	  waitForElements("[data-gt2-path=\"i/display\"] div:nth-last-child(2) > div > [role=radiogroup],\n                      [data-gt2-path=\"settings/display\"] div:nth-last-child(2) > div > [role=radiogroup]", e => {
	    let aria = e.closest("[aria-labelledby]");

	    // font size
	    aria === null || aria === void 0 || aria.querySelectorAll("[dir]:nth-child(3) + div:not([dir]) > div > div > div[dir] + div *").forEach(e => e.setAttribute("data-gt2-color-override-ignore", ""));

	    // color picker
	    aria === null || aria === void 0 || aria.querySelectorAll("[name*=COLOR_PICKER]").forEach(e => {
	      var _e$closest;
	      (_e$closest = e.closest("label")) === null || _e$closest === void 0 || _e$closest.querySelectorAll("*").forEach(e => e.setAttribute("data-gt2-color-override-ignore", ""));
	    });
	  });

	  // do not add dividers to tweet inline threads
	  waitForElements("[data-testid=cellInnerDiv] article,\n                      [data-testid=cellInnerDiv] a[href^=\"/i/status/\"]", e => {
	    var _e$closest2;
	    Array.from(((_e$closest2 = e.closest("[data-testid=cellInnerDiv]")) === null || _e$closest2 === void 0 ? void 0 : _e$closest2.children) || []).forEach(e => e.setAttribute("data-gt2-divider-add-ignore", ""));
	  });

	  // color notifications bell (activated)
	  waitForElements(getSvgSelector(NotificationsActiveSvg), e => {
	    var _e$closest3;
	    (_e$closest3 = e.closest("[role=button]")) === null || _e$closest3 === void 0 || _e$closest3.setAttribute("data-gt2-bell-full-color", "");
	  });

	  // color notifications bell (deactivated)
	  waitForElements(getSvgSelector(NotificationAddSvg), e => {
	    var _e$closest4;
	    (_e$closest4 = e.closest("[role=button]")) === null || _e$closest4 === void 0 || _e$closest4.removeAttribute("data-gt2-bell-full-color");
	  });
	}

	var esnext_iterator_some = {};

	var es_iterator_some = {};

	var hasRequiredEs_iterator_some;

	function requireEs_iterator_some () {
		if (hasRequiredEs_iterator_some) return es_iterator_some;
		hasRequiredEs_iterator_some = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var iterate = requireIterate();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var iteratorClose = requireIteratorClose();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();

		var someWithoutClosingOnEarlyError = iteratorHelperWithoutClosingOnEarlyError('some', TypeError);

		// `Iterator.prototype.some` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.some
		$({ target: 'Iterator', proto: true, real: true, forced: someWithoutClosingOnEarlyError }, {
		  some: function some(predicate) {
		    anObject(this);
		    try {
		      aCallable(predicate);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (someWithoutClosingOnEarlyError) return call(someWithoutClosingOnEarlyError, this, predicate);

		    var record = getIteratorDirect(this);
		    var counter = 0;
		    return iterate(record, function (value, stop) {
		      if (predicate(value, counter++)) return stop();
		    }, { IS_RECORD: true, INTERRUPTED: true }).stopped;
		  }
		});
		return es_iterator_some;
	}

	var hasRequiredEsnext_iterator_some;

	function requireEsnext_iterator_some () {
		if (hasRequiredEsnext_iterator_some) return esnext_iterator_some;
		hasRequiredEsnext_iterator_some = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_some();
		return esnext_iterator_some;
	}

	requireEsnext_iterator_some();

	const _logger$m = new Logger("request");

	/**
	 * Gets the default request headers.
	 * @param additionalHeaders additional headers to add
	 * @returns valid request headers object, to be used for API calls
	 */
	function getRequestHeaders(additionalHeaders) {
	  let csrf = document.cookie.match(/ct0=([^;]+)(;|$)/)[1];
	  return Object.assign({
	    authorization: "Bearer ".concat(PUBLIC_BEARER),
	    origin: "https://twitter.com",
	    referer: location.href,
	    "x-twitter-client-language": getLanguage(),
	    "x-csrf-token": csrf,
	    "x-twitter-active-user": "yes"
	    // "x-twitter-auth-type": "OAuth2Session"
	  }, additionalHeaders);
	}

	/**
	 * Gets the translation of a tweet, using the same Grok translation API as
	 * X's own "Show translation" button.
	 * @param tweetId the id of the tweet
	 * @param callback the function to execute on success
	 */
	function getTweetTranslation(tweetId, callback) {
	  if (typeof tweetId != "string" || tweetId == "") {
	    _logger$m.error("getTweetTranslation: given tweetId \"".concat(tweetId, "\" is invalid."));
	    return;
	  }
	  GM_xmlhttpRequest({
	    method: "POST",
	    url: "https://api.x.com/2/grok/translation.json",
	    headers: getRequestHeaders({
	      origin: "https://x.com",
	      "content-type": "application/json",
	      "x-twitter-auth-type": "OAuth2Session"
	    }),
	    data: JSON.stringify({
	      content_type: "POST",
	      id: tweetId,
	      dst_lang: getLanguage()
	    }),
	    timeout: 30000,
	    ontimeout: () => callback(null),
	    onload: function onload(res) {
	      const translation = res.status == 200 ? parseTranslation(res.responseText) : null;
	      if (!translation) _logger$m.error("Error occurred while translating.", res);
	      callback(translation);
	    },
	    onerror: function onerror(res) {
	      _logger$m.error("Error occurred while translating.", res);
	      callback(null);
	    }
	  });
	}

	/**
	 * Parses a response of the Grok translation API: one json object per line.
	 * A tweet that was not translated before is translated on request. Its text comes
	 * in many small parts, and the entities in the last line.
	 * @param response the response
	 * @returns the whole translation, null on error
	 */
	function parseTranslation(response) {
	  try {
	    const parts = response.split("\n").filter(line => line.trim().length > 0).map(line => JSON.parse(line));
	    const text = parts.map(part => {
	      var _part$result$text, _part$result;
	      return (_part$result$text = (_part$result = part.result) === null || _part$result === void 0 ? void 0 : _part$result.text) !== null && _part$result$text !== void 0 ? _part$result$text : "";
	    }).join("");
	    // an error in the middle leaves an incomplete text
	    if (!text || parts.some(part => !part.result)) return null;
	    return {
	      result: {
	        content_type: "POST",
	        text,
	        entities: parts.map(part => part.result.entities).filter(e => e).pop()
	      }
	    };
	  } catch (e) {
	    _logger$m.error("couldn't parse the translation", e);
	    return null;
	  }
	}

	/**
	 * Gets the translation of a profile description
	 * @param userId the id of the user profile
	 * @param callback the function execute on success
	 */
	function getProfileTranslation(userId, callback) {
	  {
	    _logger$m.error("getProfileTranslation: given userId \"".concat(userId, "\" is invalid."));
	    return;
	  }
	}

	var GrokSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"m9.27 15.28 7.98-5.92c.39-.29.95-.18 1.13.27a6.6 6.6 0 0 1-1.4 7.2 6.5 6.5 0 0 1-7.15 1.42L7.1 19.5a9 9 0 0 0 13.95-9.41h.01c-.98-4.25.24-5.95 2.75-9.42L24 .43l-3.3 3.32v-.01zm-1.65 1.44c-2.79-2.68-2.3-6.83.07-9.22a6.6 6.6 0 0 1 7.17-1.43l2.7-1.26a8.95 8.95 0 0 0-11.58.97 9.1 9.1 0 0 0-1.96 9.8c1.02 2.5-.65 4.27-2.34 6.06-.6.63-1.2 1.26-1.68 1.93z\"></path>\n    </g>\n</svg>\n";

	const _logger$l = new Logger("location.page");

	/**
	 * Checks if the current location is in a given path object.
	 * @param path the path to check
	 * @param level internal path level
	 * @returns true if the current location is in the given path object
	 */
	function onPage(path) {
	  let level = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
	  let pathSplit = location.pathname.split("/");
	  pathSplit.shift();

	  // given path is too deep
	  if (pathSplit.length < level) return false;
	  let pathCurrent = pathSplit[level];

	  // path is an array
	  if (Array.isArray(path)) {
	    for (const sub of path) {
	      // single string
	      if (typeof sub == "string" && (pathCurrent == sub || sub == "*")) return true;
	      // another path object
	      else if (typeof sub != "string" && onPage(sub, level)) return true;
	    }
	  }

	  // path object
	  else {
	    for (const [top, sub] of Object.entries(path)) {
	      if ((pathCurrent == top || top == "*") && onPage(sub, level + 1)) return true;
	    }
	  }
	  return false;
	}

	/**
	 * Checks whether the current location is a modal page.
	 * @returns true if the current location is a modal page
	 */
	function onModal() {
	  return onPage(MODAL_PAGES) || location.pathname.match(/\/(photo|video)\/\d\/?$/) != null;
	}

	/**
	 * Navigates to a url using the RichHistory prop.
	 *
	 * Falls back to normal History.pushState if RichHistory was not found.
	 * @param url the url to navigate to
	 * @param replace whether to replace the current history entry instead of adding one
	 */
	function navigate(url) {
	  let replace = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
	  let richHistory = null;
	  try {
	    richHistory = getRootReactPropByName("history", true);
	  } catch (e) {
	    // the react root can't be read (newer react version, or the userscript sandbox hides it)
	    _logger$l.debug("couldn't get the react history, falling back to popstate", e);
	  }
	  if (richHistory) {
	    try {
	      // pass plain strings: Firefox doesn't let the page read objects of an isolated script
	      if (replace) richHistory.replace(url);else richHistory.push(url);
	      return;
	    } catch (e) {
	      _logger$l.debug("react history navigation failed, falling back to popstate", e);
	    }
	  }

	  // pushState alone only changes the address bar. x.com's router follows popstate events,
	  // so fire one to make it render the new location.
	  if (replace) window.history.replaceState(null, "", url);else window.history.pushState(null, "", url);
	  // Tampermonkey's own `window` object has no dispatchEvent in an isolated world
	  document.defaultView.dispatchEvent(new PopStateEvent("popstate", {
	    state: null
	  }));
	}

	/**
	 * Opens the "All" tab when the notifications page is opened from a link of the navbar.
	 *
	 * x.com changes its own notifications link to the tab that was opened last, until the page
	 * is reloaded. On the notifications page itself the link keeps its behavior (scroll to top).
	 * @option forceAllNotifications
	 * @returns true if the page was opened, so that the original link must not be clicked
	 */
	function openAllNotifications() {
	  if (onPage(["notifications"]) || !Settings.get("forceAllNotifications")) return false;
	  _logger$l.debug("opening all notifications");
	  navigate("/notifications");
	  return true;
	}

	/**
	 * Adds a link handler to an element for soft navigation
	 * @param element the element to add the handler to
	 * @param url the url to navigate to. leave out if element is an anchor
	 */
	function addLinkClickHandler(element, url) {
	  if (!url) {
	    if (element.nodeName != "A") {
	      _logger$l.error("Cannot add link handler to an element without a provided link", element);
	      return;
	    }
	    url = element.getAttribute("href");
	  }
	  _logger$l.debug("adding click handler to element", element);
	  element.addEventListener("click", event => {
	    // let the browser handle new tab/window clicks
	    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button != 0) return;
	    event.preventDefault();
	    navigate(url);
	  });
	}

	const _logger$k = new Logger("component", "translation");

	/**
	 * Sets the label of the "Translate Tweet" button as `--gt2-translate-tweet-label` on <html>.
	 * X's own "Show translation" button shows it too (css), so that both look the same.
	 */
	function setTranslateTweetLabel() {
	  const root = document.documentElement;
	  const label = JSON.stringify(getLocalizedString("translateTweet"));
	  if (root.style.getPropertyValue("--gt2-translate-tweet-label") != label) root.style.setProperty("--gt2-translate-tweet-label", label);
	}

	/**
	 * Entry function for the inline translation component.
	 */
	function initializeInlineTranslation() {
	  // @option hideTranslateTweetButton: hidden by css, so that it has an effect right away
	  addInlineTranslateTweetButton();
	  setTranslateTweetLabel();

	  // translate quoted tweet
	  document.body.addEventListener("click", translateTweetHandler, true);
	  // translate LPL profile
	  document.body.addEventListener("click", translateProfileHandler, true);
	  // hide translation
	  document.body.addEventListener("click", hideTranslationHandler, true);
	}

	/**
	 * Adds a "Translate Tweet" button to all tweets
	 * in languages that differ from the current display
	 * language.
	 */
	function addInlineTranslateTweetButton() {
	  waitForElements("[data-testid=tweet] [lang]", e => {
	    var _e$closest;
	    // ignore tweets that already have a translate button
	    if (e.parentElement.querySelectorAll(":scope > [role=button]").length) return;

	    // X shows its own "Show translation" button on the focused tweet
	    let article = e.closest("article[data-testid=tweet]");
	    let isQuotedTweet = ((_e$closest = e.closest("div[aria-labelledby]")) === null || _e$closest === void 0 ? void 0 : _e$closest.closest("article[data-testid=tweet]")) == article;
	    if (article !== null && article !== void 0 && article.matches("[tabindex='-1']") && !isQuotedTweet) return;
	    let tweetLang = e.getAttribute("lang");
	    if (tweetLang != getLanguage() && tweetLang != "und") {
	      e.insertAdjacentHTML("afterend", /*html*/"\n                <div class=\"gt2-translate-tweet\">\n                    ".concat(getLocalizedString("translateTweet"), "\n                </div>"));
	      _logger$k.debug("added translate button to element: ", e);
	    }
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Handler for clicking the "Show original" button next to "Translated from <language>"
	 * to hide the translation again.
	 * @param event the mouse event
	 */
	function hideTranslationHandler(event) {
	  let target = event.target;
	  if (!target.matches(".gt2-show-original")) return;
	  event.preventDefault();
	  // a click on the tweet would open it
	  event.stopPropagation();
	  let info = target.closest(".gt2-translated-tweet-info");
	  info.parentElement.querySelectorAll(".gt2-translated-tweet, .gt2-translated-tweet-info").forEach(e => e.classList.add("gt2-hidden"));
	  let prev = info;
	  while ((prev = prev.previousElementSibling) != null) {
	    if (prev.matches(".gt2-translate-tweet, [role=button]")) prev.classList.remove("gt2-hidden");
	  }
	  _logger$k.debug("translation hidden", target);
	}

	/**
	 * Handler for clicking a "Translate tweet" button.
	 * @param event the mouse event
	 */
	function translateTweetHandler(event) {
	  var _target$closest;
	  let target = event.target;
	  if (!target.matches(".gt2-translate-tweet")) return;
	  event.preventDefault();

	  // already translated
	  if (target.parentElement.querySelector(".gt2-translated-tweet")) {
	    target.classList.add("gt2-hidden");
	    target.parentElement.querySelectorAll(".gt2-translated-tweet, .gt2-translated-tweet-info").forEach(e => e.classList.remove("gt2-hidden"));
	    _logger$k.debug("translation shown", target);
	    return;
	  }
	  let isQuotedTweet = (target === null || target === void 0 || (_target$closest = target.closest("div[aria-labelledby]")) === null || _target$closest === void 0 ? void 0 : _target$closest.closest("article[data-testid=tweet]")) != null;
	  const tweet = getTweetData(target.closest("article[data-testid=tweet]"));
	  if (!tweet) return;

	  // quoted tweet
	  if (isQuotedTweet) {
	    _logger$k.debug("translating quoted tweet...");
	    getTweetTranslation(tweet.quoted_status.id_str, response => onTweetTranslationRequest(target, tweet.quoted_status.lang, response));
	  }

	  // normal tweet
	  else {
	    _logger$k.debug("translating normal tweet...");
	    getTweetTranslation(tweet.id_str, response => onTweetTranslationRequest(target, tweet.lang, response));
	  }
	}

	/**
	 * Callback function for tweet translation requests.
	 * @param target the target element
	 * @param sourceLanguage the language code of the tweet
	 * @param response the API response, null on error
	 */
	function onTweetTranslationRequest(target, sourceLanguage, response) {
	  var _response$result;
	  _logger$k.debug("got translation response", response);
	  let html = response !== null && response !== void 0 && (_response$result = response.result) !== null && _response$result !== void 0 && _response$result.text ? getTranslationHtml({
	    translation: response.result.text,
	    entities: response.result.entities,
	    localizedSourceLanguage: getLocalizedLanguageName(sourceLanguage),
	    translationSource: "Grok"
	  })
	  // the original text stays
	  : /*html*/"\n            <div class=\"gt2-translated-tweet gt2-translation-error\">API error translating tweet</div>";
	  target.classList.add("gt2-hidden");
	  target.insertAdjacentHTML("afterend", html);
	  target.parentElement.querySelectorAll(".gt2-translated-tweet a[href^=\"/\"]").forEach(e => addLinkClickHandler(e));
	}

	/**
	 * Gets the name of a language in the current display language.
	 * @param lang language code, e.g. "en"
	 * @returns the localized name, e.g. "英語", or the code if unknown
	 */
	function getLocalizedLanguageName(lang) {
	  try {
	    var _Intl$DisplayNames$of;
	    return (_Intl$DisplayNames$of = new Intl.DisplayNames([getLanguage()], {
	      type: "language"
	    }).of(lang)) !== null && _Intl$DisplayNames$of !== void 0 ? _Intl$DisplayNames$of : lang;
	  } catch (_unused) {
	    return lang;
	  }
	}

	// TODO
	function translateProfileHandler(event) {
	  let target = event.target;
	  if (!target.matches(".gt2-translate-profile")) return;
	  event.preventDefault();
	  _logger$k.debug("translating profile...");
	  _logger$k.error("NOT IMPLEMENTED");
	  let userId;
	  getProfileTranslation(userId);
	}

	/**
	 * Gets the line above a translated text, which looks like the one of X:
	 * icon, "Translated from <language>" and "Show original".
	 * @param info the localized string "Translated from <language>"
	 */
	function getTranslationInfoHtml(info) {
	  return /*html*/"\n        <div class=\"gt2-translated-tweet-info\">\n            ".concat(GrokSvg, "\n            <span>").concat(info, "</span>\n            <button type=\"button\" class=\"gt2-show-original\">").concat(getLocalizedString("showOriginal"), "</button>\n        </div>");
	}

	/**
	 * Gets a translated tweet DOM object from a translation object.
	 * @param translation tweet translation object
	 * @returns a translated tweet DOM object
	 */
	function getTranslationHtml(translation) {
	  let tl = translation.translation;
	  if (translation.entities) {
	    _logger$k.debug("adding entities to translation...");
	    tl = tl.populateWithEntities(translation.entities);
	  }
	  _logger$k.debug("replacing emojis...");
	  tl = tl.replaceEmojis();
	  let info = getLocalizedReplaceableString("translatedTweetInfo", {
	    lang: translation.localizedSourceLanguage,
	    source: translation.translationSource
	  });
	  return /*html*/"\n        ".concat(getTranslationInfoHtml(info), "\n        <div class=\"gt2-translated-tweet\">").concat(tl, "</div>");
	}

	var es_array_reverse = {};

	var hasRequiredEs_array_reverse;

	function requireEs_array_reverse () {
		if (hasRequiredEs_array_reverse) return es_array_reverse;
		hasRequiredEs_array_reverse = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThis();
		var isArray = requireIsArray();

		var nativeReverse = uncurryThis([].reverse);
		var test = [1, 2];

		// `Array.prototype.reverse` method
		// https://tc39.es/ecma262/#sec-array.prototype.reverse
		// fix for Safari 12.0 bug
		// https://bugs.webkit.org/show_bug.cgi?id=188794
		$({ target: 'Array', proto: true, forced: String(test) === String(test.reverse()) }, {
		  reverse: function reverse() {
		    // eslint-disable-next-line no-self-assign -- dirty hack
		    if (isArray(this)) this.length = this.length;
		    return nativeReverse(this);
		  }
		});
		return es_array_reverse;
	}

	requireEs_array_reverse();

	var BirdSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M23.643 4.937c-.835.37-1.732.62-2.675.733.962-.576 1.7-1.49 2.048-2.578-.9.534-1.897.922-2.958 1.13-.85-.904-2.06-1.47-3.4-1.47-2.572 0-4.658 2.086-4.658 4.66 0 .364.042.718.12 1.06-3.873-.195-7.304-2.05-9.602-4.868-.4.69-.63 1.49-.63 2.342 0 1.616.823 3.043 2.072 3.878-.764-.025-1.482-.234-2.11-.583v.06c0 2.257 1.605 4.14 3.737 4.568-.392.106-.803.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.313 3.198 4.352 3.234-1.595 1.25-3.604 1.995-5.786 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.093 7.14 2.093 8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602.91-.658 1.7-1.477 2.323-2.41z\"/>\n    </g>\n</svg>\n";

	const _logger$j = new Logger("component", "navbar");

	/**
	 * Entry function for adding the navbar component.
	 */
	function initializeNavbar() {
	  _logger$j.debug("initializing navbar");
	  addNavbar();
	  addSearch();
	}

	/**
	 * Adds the navbar to the page.
	 */
	function addNavbar() {
	  _logger$j.debug("waiting for header to appear");
	  waitForElements("nav > [data-testid]", () => {
	    if (document.querySelector(".gt2-nav")) return;
	    let loggedIn = isLoggedIn();
	    document.querySelector("main").insertAdjacentHTML("beforebegin", /*html*/"\n        <nav class=\"gt2-nav\">\n          <div class=\"gt2-nav-left\"></div>\n          <div class=\"gt2-nav-center\">\n            <a class=\"gt2-nav-bird\" href=\"".concat(loggedIn ? "/home" : "/", "\"></a>\n          </div>\n          <div class=\"gt2-nav-right\">\n            <div class=\"gt2-search\"></div>\n            ").concat(loggedIn ? "\n            <div class=\"gt2-toggle-navbar-dropdown\">\n              <img src=\"".concat(getCurrentUserInfo().avatarUrl, "\" />\n            </div>\n            <div class=\"gt2-compose\">").concat(getLocalizedString("composeNewTweet"), "</div>") : "", "\n          </div>\n        </nav>\n        <div class=\"gt2-search-overflow-hider\"></div>"));
	    _logger$j.debug("added navbar");
	    let navbarElementsToAdd = [];

	    // home, notifications, messages (and explore on smaller screens)
	    if (loggedIn) {
	      navbarElementsToAdd = [{
	        selector: "[data-testid=AppTabBar_Home_Link]",
	        localizedString: getLocalizedString("navHome")
	      }, {
	        selector: "[data-testid=AppTabBar_Notifications_Link]",
	        localizedString: getLocalizedString("navNotifications")
	      }, {
	        selector: "[data-testid=AppTabBar_DirectMessage_Link]",
	        localizedString: getLocalizedString("navMessages")
	      }];
	      if (window.innerWidth < 1005) navbarElementsToAdd.push({
	        selector: "[data-testid=AppTabBar_Explore_Link]",
	        localizedString: getLocalizedString("navExplore")
	      });
	    }

	    // not logged in
	    else {
	      navbarElementsToAdd = [{
	        selector: "[data-testid=AppTabBar_Explore_Link]",
	        localizedString: getLocalizedString("navExplore")
	      }, {
	        selector: "a[href=\"/settings\"]",
	        localizedString: getLocalizedString("navSettings")
	      }];
	    }
	    for (let elem of navbarElementsToAdd) {
	      // check for updates
	      watchForElementChanges("header ".concat(elem.selector), () => {
	        if (!onModal()) {
	          addOrUpdateNavbarElement(elem.selector, elem.localizedString);
	          highlightNavbarLocation();
	        }
	      }, {
	        mutationObserverOptions: {
	          subtree: true
	        }
	      });
	    }

	    // add bird
	    addBird();

	    // handler for compose tweet button
	    let composeTweetOrig = document.querySelector("header a[href=\"/compose/post\"], header a[href=\"/compose/tweet\"], header [data-testid=SideNav_NewTweet_Button]");
	    let composeTweetMock = document.querySelector(".gt2-nav .gt2-compose");
	    addClickHandlerToMockElement(composeTweetMock, composeTweetOrig);

	    // handler for dropdown button
	    document.querySelector(".gt2-toggle-navbar-dropdown").addEventListener("click", dropdownToggledHandler);
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Highlights the current location in the navbar.
	 */
	function highlightNavbarLocation() {
	  var _document$querySelect;
	  (_document$querySelect = document.querySelectorAll(".gt2-nav-left > a")) === null || _document$querySelect === void 0 || _document$querySelect.forEach(e => e.classList.remove("active"));
	  // pages below /i/ have nothing in common, e.g. /i/chat and /i/bookmarks
	  const path = location.pathname.split("/").slice(1);
	  let elem = document.querySelector(".gt2-nav a[href^='/".concat(path.slice(0, path[0] == "i" ? 2 : 1).join("/"), "']"));
	  if (elem) {
	    elem.classList.add("active");
	    _logger$j.debug("highlighted location on navbar element:", elem);
	  }
	}

	/**
	 * Adds or updates a navbar element by a given selector.
	 * @param selector Selector string of the navbar element to add
	 * @param localizedString localized string of the text
	 */
	function addOrUpdateNavbarElement(selector, localizedString) {
	  let origElem = document.querySelector("header ".concat(selector));
	  if (!origElem) {
	    _logger$j.error("Error finding navbar element with selector \"".concat(selector, "\""));
	    return;
	  }
	  let mockElem = document.querySelector(".gt2-nav ".concat(selector));

	  // mock element does not exist
	  if (!mockElem) {
	    document.querySelector(".gt2-nav-left").insertAdjacentHTML("beforeend", origElem.outerHTML);
	    _logger$j.debug("added navbar element with selector \"".concat(selector, "\""));
	    mockElem = document.querySelector(".gt2-nav ".concat(selector));

	    // runs before the click handler below
	    if (selector.includes("AppTabBar_Notifications_Link")) {
	      mockElem.addEventListener("click", event => {
	        if (event.ctrlKey || event.metaKey || event.shiftKey || event.button != 0) return;
	        if (openAllNotifications()) {
	          event.preventDefault();
	          event.stopImmediatePropagation();
	        }
	      });
	    }

	    // click handler: x.com may have replaced its link since, and the old one keeps its old url
	    addClickHandlerToMockElement(mockElem, () => {
	      var _document$querySelect2;
	      return (_document$querySelect2 = document.querySelector("header ".concat(selector))) !== null && _document$querySelect2 !== void 0 ? _document$querySelect2 : origElem;
	    });
	  }

	  // mock element already exists
	  else {
	    mockElem.innerHTML = origElem.innerHTML;
	    _logger$j.debug("updated navbar element with selector \"".concat(selector, "\""));
	  }
	  mockElem.firstElementChild.setAttribute("data-gt2-color-override-ignore", "");
	  mockElem.firstElementChild.insertAdjacentHTML("beforeend", /*html*/"\n        <div class=\"gt2-nav-header\">".concat(localizedString, "</div>"));
	}

	/**
	 * Adds the search box to the navbar.
	 */
	function addSearch() {
	  _logger$j.debug("waiting for search to appear");
	  let abortController = null;
	  waitForElements(".gt2-search", mockSearch => {
	    var _abortController;
	    // the navbar is added again after a change of the theme: a search box that is still waiting
	    // for the previous one would take the element away
	    (_abortController = abortController) === null || _abortController === void 0 || _abortController.abort();
	    abortController = new AbortController();
	    waitForElements("[data-testid=sidebarColumn] [data-testid=SearchBox_Search_Input]", search => {
	      var _search$closest;
	      let searchContainer = (_search$closest = search.closest("form")) === null || _search$closest === void 0 || (_search$closest = _search$closest.parentElement) === null || _search$closest === void 0 || (_search$closest = _search$closest.parentElement) === null || _search$closest === void 0 || (_search$closest = _search$closest.parentElement) === null || _search$closest === void 0 ? void 0 : _search$closest.parentElement;
	      if (!searchContainer) {
	        _logger$j.error("search container not found");
	        return;
	      }

	      // replace mock search
	      let hadInput = mockSearch.querySelector("input") != null;
	      mockSearch.replaceChildren(searchContainer);
	      _logger$j.debug(hadInput ? "updated search in navbar" : "added search to navbar");
	    }, {
	      waitOnce: false,
	      signal: abortController.signal
	    });
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Removes the search from the navbar.
	 */
	function removeSearch() {
	  let search = document.querySelector(".gt2-search");
	  if (search) {
	    search.replaceChildren();
	    _logger$j.debug("removed search");
	  }
	}

	/**
	 * Adds the twitter bird to the navbar.
	 */
	function addBird() {
	  // The bird option replaces the X logo with a css mask, which Firefox
	  // does not apply to svg paths, so the bird is inserted directly.
	  const insertLogo = (mockBird, logo) => mockBird.insertAdjacentHTML("beforeend", Settings.get("birdIcon") ? BirdSvg : logo.outerHTML);

	  // the logo may be rendered after the navbar elements
	  waitForElements("header h1 svg", logo => {
	    let mockBird = document.querySelector(".gt2-nav-bird");
	    if (!mockBird || mockBird.querySelector("svg")) return;
	    insertLogo(mockBird, logo);
	    addLinkClickHandler(mockBird);
	    _logger$j.debug("added twitter bird to navbar");
	  });
	  Settings.onChange(key => {
	    const mockBird = document.querySelector(".gt2-nav-bird");
	    const logo = document.querySelector("header h1 svg");
	    if (key != "birdIcon" || !mockBird || !logo) return;
	    mockBird.querySelectorAll("svg").forEach(e => e.remove());
	    insertLogo(mockBird, logo);
	  });
	}

	/**
	 * Handler for the dropdown button in the navbar.
	 */
	function dropdownToggledHandler() {
	  let info = getCurrentUserInfo();
	  _logger$j.debug("dropdown menu toggled");

	  // open "more menu"
	  let moreMenuButton = document.querySelector("header [data-testid=AppTabBar_More_Menu]");
	  moreMenuButton.click();

	  // add elements to navbar dropdown menu
	  waitForElements("#layers [data-testid=Dropdown]", moreMenu => {
	    var _moreMenu$querySelect, _moreMenu$querySelect2;
	    moreMenu.closest("[role=menu]").classList.add("gt2-navbar-dropdown");

	    // separator line
	    let separatorHtml = (_moreMenu$querySelect = (_moreMenu$querySelect2 = moreMenu.querySelector("[role=separator]")) === null || _moreMenu$querySelect2 === void 0 || (_moreMenu$querySelect2 = _moreMenu$querySelect2.parentElement) === null || _moreMenu$querySelect2 === void 0 ? void 0 : _moreMenu$querySelect2.outerHTML) !== null && _moreMenu$querySelect !== void 0 ? _moreMenu$querySelect : "";

	    // items from left menu to attach
	    let toAttach = [{
	      selector: "a[href=\"/".concat(info.screenName, "\"]"),
	      localizedString: getLocalizedString("navProfile")
	    }, {
	      selector: "a[href$=\"/lists\"]",
	      localizedString: getLocalizedString("navLists")
	    }, {
	      selector: "a[href$=\"/bookmarks\"]",
	      localizedString: getLocalizedString("navBookmarks")
	    }, {
	      selector: "a[href$=\"/communities\"]",
	      localizedString: getLocalizedString("navCommunities")
	    }, {
	      selector: "a[href=\"/explore\"]",
	      localizedString: getLocalizedString("navExplore")
	    }];
	    for (let elem of toAttach.reverse()) {
	      let origElem = document.querySelector("header nav ".concat(elem.selector));
	      if (!origElem) continue;
	      moreMenu.insertAdjacentHTML("afterbegin", origElem.outerHTML);
	      let mockElem = moreMenu.querySelector(elem.selector);
	      mockElem.firstElementChild.insertAdjacentHTML("beforeend", /*html*/"<span>".concat(elem.localizedString, "</span>"));
	      addClickHandlerToMockElement(mockElem, origElem, () => moreMenuButton.click());
	      _logger$j.debug("added dropdown element with selector \"".concat(elem.selector, "\""));
	    }

	    // expand sections
	    moreMenu.querySelectorAll("[aria-expanded=false]").forEach(e => {
	      e.click();
	      e.nextElementSibling.insertAdjacentHTML("afterend", separatorHtml);
	    });
	    moreMenu.insertAdjacentHTML("beforeend", /*html*/"<a href=\"/logout\" class=\"gt2-toggle-logout\">Logout</a>");
	    addLinkClickHandler(moreMenu.querySelector(".gt2-toggle-logout"));
	    moreMenu.classList.add("gt2-navbar-dropdown-buttons-added");

	    // add ability to middle mouse click all items
	    moreMenu.addEventListener("mouseup", event => {
	      event.preventDefault();
	      let target = event.target;
	      if (target.closest("a") && event.button == 1) {
	        target.dispatchEvent(new MouseEvent("click", {
	          ctrlKey: true
	        }));
	        _logger$j.debug("middle clicked dropdown element", target.closest("a"));
	      }
	    });
	  });
	}

	var es_parseInt = {};

	var numberParseInt;
	var hasRequiredNumberParseInt;

	function requireNumberParseInt () {
		if (hasRequiredNumberParseInt) return numberParseInt;
		hasRequiredNumberParseInt = 1;
		var globalThis = requireGlobalThis();
		var fails = requireFails();
		var uncurryThis = requireFunctionUncurryThis();
		var toString = requireToString();
		var trim = requireStringTrim().trim;
		var whitespaces = requireWhitespaces();

		var $parseInt = globalThis.parseInt;
		var Symbol = globalThis.Symbol;
		var ITERATOR = Symbol && Symbol.iterator;
		var hex = /^[+-]?0x/i;
		var exec = uncurryThis(hex.exec);
		var FORCED = $parseInt(whitespaces + '08') !== 8 || $parseInt(whitespaces + '0x16') !== 22
		  // MS Edge 18- broken with boxed symbols
		  || (ITERATOR && !fails(function () { $parseInt(Object(ITERATOR)); }));

		// `parseInt` method
		// https://tc39.es/ecma262/#sec-parseint-string-radix
		numberParseInt = FORCED ? function parseInt(string, radix) {
		  var S = trim(toString(string));
		  return $parseInt(S, (radix >>> 0) || (exec(hex, S) ? 16 : 10));
		} : $parseInt;
		return numberParseInt;
	}

	var hasRequiredEs_parseInt;

	function requireEs_parseInt () {
		if (hasRequiredEs_parseInt) return es_parseInt;
		hasRequiredEs_parseInt = 1;
		var $ = require_export();
		var $parseInt = requireNumberParseInt();

		// `parseInt` method
		// https://tc39.es/ecma262/#sec-parseint-string-radix
		$({ global: true, forced: parseInt !== $parseInt }, {
		  parseInt: $parseInt
		});
		return es_parseInt;
	}

	requireEs_parseInt();

	var pickr_min = {exports: {}};

	/*! Pickr 1.9.1 MIT | https://github.com/Simonwep/pickr */

	var hasRequiredPickr_min;

	function requirePickr_min () {
		if (hasRequiredPickr_min) return pickr_min.exports;
		hasRequiredPickr_min = 1;
		(function (module, exports) {
			!function(t,e){module.exports=e();}(self,(()=>(()=>{var t={d:(e,o)=>{for(var n in o)t.o(o,n)&&!t.o(e,n)&&Object.defineProperty(e,n,{enumerable:true,get:o[n]});},o:(t,e)=>Object.prototype.hasOwnProperty.call(t,e),r:t=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:true});}},e={};t.d(e,{default:()=>E});var o={};function n(t,e,o,n,i={}){e instanceof HTMLCollection||e instanceof NodeList?e=Array.from(e):Array.isArray(e)||(e=[e]),Array.isArray(o)||(o=[o]);for(const s of e)for(const e of o)s[t](e,n,{capture:false,...i});return Array.prototype.slice.call(arguments,1)}t.r(o),t.d(o,{adjustableInputNumbers:()=>p,createElementFromString:()=>r,createFromTemplate:()=>a,eventPath:()=>l,off:()=>s,on:()=>i,resolveElement:()=>c});const i=n.bind(null,"addEventListener"),s=n.bind(null,"removeEventListener");function r(t){const e=document.createElement("div");return e.innerHTML=t.trim(),e.firstElementChild}function a(t){const e=(t,e)=>{const o=t.getAttribute(e);return t.removeAttribute(e),o},o=(t,n={})=>{const i=e(t,":obj"),s=e(t,":ref"),r=i?n[i]={}:n;s&&(n[s]=t);for(const n of Array.from(t.children)){const t=e(n,":arr"),i=o(n,t?{}:r);t&&(r[t]||(r[t]=[])).push(Object.keys(i).length?i:n);}return n};return o(r(t))}function l(t){let e=t.path||t.composedPath&&t.composedPath();if(e)return e;let o=t.target.parentElement;for(e=[t.target,o];o=o.parentElement;)e.push(o);return e.push(document,window),e}function c(t){return t instanceof Element?t:"string"==typeof t?t.split(/>>/g).reduce(((t,e,o,n)=>(t=t.querySelector(e),o<n.length-1?t.shadowRoot:t)),document):null}function p(t,e=(t=>t)){function o(o){const n=[.001,.01,.1][Number(o.shiftKey||2*o.ctrlKey)]*(o.deltaY<0?1:-1);let i=0,s=t.selectionStart;t.value=t.value.replace(/[\d.]+/g,((t,o)=>o<=s&&o+t.length>=s?(s=o,e(Number(t),n,i)):(i++,t))),t.focus(),t.setSelectionRange(s,s),o.preventDefault(),t.dispatchEvent(new Event("input"));}i(t,"focus",(()=>i(window,"wheel",o,{passive:false}))),i(t,"blur",(()=>s(window,"wheel",o)));}const{min:u,max:h,floor:d,round:m}=Math;function f(t,e,o){e/=100,o/=100;const n=d(t=t/360*6),i=t-n,s=o*(1-e),r=o*(1-i*e),a=o*(1-(1-i)*e),l=n%6;return [255*[o,r,s,s,a,o][l],255*[a,o,o,r,s,s][l],255*[s,s,a,o,o,r][l]]}function v(t,e,o){const n=(2-(e/=100))*(o/=100)/2;return 0!==n&&(e=1===n?0:n<.5?e*o/(2*n):e*o/(2-2*n)),[t,100*e,100*n]}function b(t,e,o){const n=u(t/=255,e/=255,o/=255),i=h(t,e,o),s=i-n;let r,a;if(0===s)r=a=0;else {a=s/i;const n=((i-t)/6+s/2)/s,l=((i-e)/6+s/2)/s,c=((i-o)/6+s/2)/s;t===i?r=c-l:e===i?r=1/3+n-c:o===i&&(r=2/3+l-n),r<0?r+=1:r>1&&(r-=1);}return [360*r,100*a,100*i]}function y(t,e,o,n){e/=100,o/=100;return [...b(255*(1-u(1,(t/=100)*(1-(n/=100))+n)),255*(1-u(1,e*(1-n)+n)),255*(1-u(1,o*(1-n)+n)))]}function g(t,e,o){e/=100;const n=2*(e*=(o/=100)<.5?o:1-o)/(o+e)*100,i=100*(o+e);return [t,isNaN(n)?0:n,i]}function _(t){return b(...t.match(/.{2}/g).map((t=>parseInt(t,16))))}function w(t){t=t.match(/^[a-zA-Z]+$/)?function(t){if("black"===t.toLowerCase())return "#000";const e=document.createElement("canvas").getContext("2d");return e.fillStyle=t,"#000"===e.fillStyle?null:e.fillStyle}(t):t;const e={cmyk:/^cmyk\D+([\d.]+)\D+([\d.]+)\D+([\d.]+)\D+([\d.]+)/i,rgba:/^rgba?\D+([\d.]+)(%?)\D+([\d.]+)(%?)\D+([\d.]+)(%?)\D*?(([\d.]+)(%?)|$)/i,hsla:/^hsla?\D+([\d.]+)\D+([\d.]+)\D+([\d.]+)\D*?(([\d.]+)(%?)|$)/i,hsva:/^hsva?\D+([\d.]+)\D+([\d.]+)\D+([\d.]+)\D*?(([\d.]+)(%?)|$)/i,hexa:/^#?(([\dA-Fa-f]{3,4})|([\dA-Fa-f]{6})|([\dA-Fa-f]{8}))$/i},o=t=>t.map((t=>/^(|\d+)\.\d+|\d+$/.test(t)?Number(t):void 0));let n;t:for(const i in e)if(n=e[i].exec(t))switch(i){case "cmyk":{const[,t,e,s,r]=o(n);if(t>100||e>100||s>100||r>100)break t;return {values:y(t,e,s,r),type:i}}case "rgba":{let[,t,,e,,s,,,r]=o(n);if(t="%"===n[2]?t/100*255:t,e="%"===n[4]?e/100*255:e,s="%"===n[6]?s/100*255:s,r="%"===n[9]?r/100:r,t>255||e>255||s>255||r<0||r>1)break t;return {values:[...b(t,e,s),r],a:r,type:i}}case "hexa":{let[,t]=n;4!==t.length&&3!==t.length||(t=t.split("").map((t=>t+t)).join(""));const e=t.substring(0,6);let o=t.substring(6);return o=o?parseInt(o,16)/255:void 0,{values:[..._(e),o],a:o,type:i}}case "hsla":{let[,t,e,s,,r]=o(n);if(r="%"===n[6]?r/100:r,t>360||e>100||s>100||r<0||r>1)break t;return {values:[...g(t,e,s),r],a:r,type:i}}case "hsva":{let[,t,e,s,,r]=o(n);if(r="%"===n[6]?r/100:r,t>360||e>100||s>100||r<0||r>1)break t;return {values:[t,e,s,r],a:r,type:i}}}return {values:null,type:null}}function A(t=0,e=0,o=0,n=1){const i=(t,e)=>(o=-1)=>e(~o?t.map((t=>Number(t.toFixed(o)))):t),s={h:t,s:e,v:o,a:n,toHSVA(){const t=[s.h,s.s,s.v,s.a];return t.toString=i(t,(t=>`hsva(${t[0]}, ${t[1]}%, ${t[2]}%, ${s.a})`)),t},toHSLA(){const t=[...v(s.h,s.s,s.v),s.a];return t.toString=i(t,(t=>`hsla(${t[0]}, ${t[1]}%, ${t[2]}%, ${s.a})`)),t},toRGBA(){const t=[...f(s.h,s.s,s.v),s.a];return t.toString=i(t,(t=>`rgba(${t[0]}, ${t[1]}, ${t[2]}, ${s.a})`)),t},toCMYK(){const t=function(t,e,o){const n=f(t,e,o),i=n[0]/255,s=n[1]/255,r=n[2]/255,a=u(1-i,1-s,1-r);return [100*(1===a?0:(1-i-a)/(1-a)),100*(1===a?0:(1-s-a)/(1-a)),100*(1===a?0:(1-r-a)/(1-a)),100*a]}(s.h,s.s,s.v);return t.toString=i(t,(t=>`cmyk(${t[0]}%, ${t[1]}%, ${t[2]}%, ${t[3]}%)`)),t},toHEXA(){const t=function(t,e,o){return f(t,e,o).map((t=>m(t).toString(16).padStart(2,"0")))}(s.h,s.s,s.v),e=s.a>=1?"":Number((255*s.a).toFixed(0)).toString(16).toUpperCase().padStart(2,"0");return e&&t.push(e),t.toString=()=>`#${t.join("").toUpperCase()}`,t},clone:()=>A(s.h,s.s,s.v,s.a)};return s}const $=t=>Math.max(Math.min(t,1),0);function C(t){const e={options:Object.assign({lock:null,onchange:()=>0,onstop:()=>0},t),_keyboard(t){const{options:o}=e,{type:n,key:i}=t;if(document.activeElement===o.wrapper){const{lock:o}=e.options,s="ArrowUp"===i,r="ArrowRight"===i,a="ArrowDown"===i,l="ArrowLeft"===i;if("keydown"===n&&(s||r||a||l)){let n=0,i=0;"v"===o?n=s||r?1:-1:"h"===o?n=s||r?-1:1:(i=s?-1:a?1:0,n=l?-1:r?1:0),e.update($(e.cache.x+.01*n),$(e.cache.y+.01*i)),t.preventDefault();}else i.startsWith("Arrow")&&(e.options.onstop(),t.preventDefault());}},_tapstart(t){i(document,["mouseup","touchend","touchcancel"],e._tapstop),i(document,["mousemove","touchmove"],e._tapmove),t.cancelable&&t.preventDefault(),e._tapmove(t);},_tapmove(t){const{options:o,cache:n}=e,{lock:i,element:s,wrapper:r}=o,a=r.getBoundingClientRect();let l=0,c=0;if(t){const e=t&&t.touches&&t.touches[0];l=t?(e||t).clientX:0,c=t?(e||t).clientY:0,l<a.left?l=a.left:l>a.left+a.width&&(l=a.left+a.width),c<a.top?c=a.top:c>a.top+a.height&&(c=a.top+a.height),l-=a.left,c-=a.top;}else n&&(l=n.x*a.width,c=n.y*a.height);"h"!==i&&(s.style.left=`calc(${l/a.width*100}% - ${s.offsetWidth/2}px)`),"v"!==i&&(s.style.top=`calc(${c/a.height*100}% - ${s.offsetHeight/2}px)`),e.cache={x:l/a.width,y:c/a.height};const p=$(l/a.width),u=$(c/a.height);switch(i){case "v":return o.onchange(p);case "h":return o.onchange(u);default:return o.onchange(p,u)}},_tapstop(){e.options.onstop(),s(document,["mouseup","touchend","touchcancel"],e._tapstop),s(document,["mousemove","touchmove"],e._tapmove);},trigger(){e._tapmove();},update(t=0,o=0){const{left:n,top:i,width:s,height:r}=e.options.wrapper.getBoundingClientRect();"h"===e.options.lock&&(o=t),e._tapmove({clientX:n+s*t,clientY:i+r*o});},destroy(){const{options:t,_tapstart:o,_keyboard:n}=e;s(document,["keydown","keyup"],n),s([t.wrapper,t.element],"mousedown",o),s([t.wrapper,t.element],"touchstart",o,{passive:false});}},{options:o,_tapstart:n,_keyboard:r}=e;return i([o.wrapper,o.element],"mousedown",n),i([o.wrapper,o.element],"touchstart",n,{passive:false}),i(document,["keydown","keyup"],r),e}function k(t={}){t=Object.assign({onchange:()=>0,className:"",elements:[]},t);const e=i(t.elements,"click",(e=>{t.elements.forEach((o=>o.classList[e.target===o?"add":"remove"](t.className))),t.onchange(e),e.stopPropagation();}));return {destroy:()=>s(...e)}}const S={variantFlipOrder:{start:"sme",middle:"mse",end:"ems"},positionFlipOrder:{top:"tbrl",right:"rltb",bottom:"btrl",left:"lrbt"},position:"bottom",margin:8,padding:0},O=(t,e,o)=>{const n="object"!=typeof t||t instanceof HTMLElement?{reference:t,popper:e,...o}:t;return {update(t=n){const{reference:e,popper:o}=Object.assign(n,t);if(!o||!e)throw new Error("Popper- or reference-element missing.");return ((t,e,o)=>{const{container:n,arrow:i,margin:s,padding:r,position:a,variantFlipOrder:l,positionFlipOrder:c}={container:document.documentElement.getBoundingClientRect(),...S,...o},{left:p,top:u}=e.style;e.style.left="0",e.style.top="0";const h=t.getBoundingClientRect(),d=e.getBoundingClientRect(),m={t:h.top-d.height-s,b:h.bottom+s,r:h.right+s,l:h.left-d.width-s},f={vs:h.left,vm:h.left+h.width/2-d.width/2,ve:h.left+h.width-d.width,hs:h.top,hm:h.bottom-h.height/2-d.height/2,he:h.bottom-d.height},[v,b="middle"]=a.split("-"),y=c[v],g=l[b],{top:_,left:w,bottom:A,right:$}=n;for(const t of y){const o="t"===t||"b"===t;let n=m[t];const[s,a]=o?["top","left"]:["left","top"],[l,c]=o?[d.height,d.width]:[d.width,d.height],[p,u]=o?[A,$]:[$,A],[v,b]=o?[_,w]:[w,_];if(!(n<v||n+l+r>p))for(const p of g){let m=f[(o?"v":"h")+p];if(!(m<b||m+c+r>u)){if(m-=d[a],n-=d[s],e.style[a]=`${m}px`,e.style[s]=`${n}px`,i){const e=o?h.width/2:h.height/2,r=c/2,u=e>r,d=m+{s:u?r:e,m:r,e:u?r:c-e}[p],f=n+{t:l,b:0,r:0,l}[t];i.style[a]=`${d}px`,i.style[s]=`${f}px`;}return t+p}}}return e.style.left=p,e.style.top=u,null})(e,o,n)}}};class E{static utils=o;static version="1.9.1";static I18N_DEFAULTS={"ui:dialog":"color picker dialog","btn:toggle":"toggle color picker dialog","btn:swatch":"color swatch","btn:last-color":"use previous color","btn:save":"Save","btn:cancel":"Cancel","btn:clear":"Clear","aria:btn:save":"save and close","aria:btn:cancel":"cancel and close","aria:btn:clear":"clear and close","aria:input":"color input field","aria:palette":"color selection area","aria:hue":"hue selection slider","aria:opacity":"selection slider"};static DEFAULT_OPTIONS={appClass:null,theme:"classic",useAsButton:false,padding:8,disabled:false,comparison:true,closeOnScroll:false,outputPrecision:0,lockOpacity:false,autoReposition:true,container:"body",components:{interaction:{}},i18n:{},swatches:null,inline:false,sliders:null,default:"#42445a",defaultRepresentation:null,position:"bottom-middle",adjustableNumbers:true,showAlways:false,closeWithKey:"Escape"};_initializingActive=true;_recalc=true;_nanopop=null;_root=null;_color=A();_lastColor=A();_swatchColors=[];_setupAnimationFrame=null;_eventListener={init:[],save:[],hide:[],show:[],clear:[],change:[],changestop:[],cancel:[],swatchselect:[]};constructor(t){this.options=t=Object.assign({...E.DEFAULT_OPTIONS},t);const{swatches:e,components:o,theme:n,sliders:i,lockOpacity:s,padding:r}=t;["nano","monolith"].includes(n)&&!i&&(t.sliders="h"),o.interaction||(o.interaction={});const{preview:a,opacity:l,hue:c,palette:p}=o;o.opacity=!s&&l,o.palette=p||a||l||c,this._preBuild(),this._buildComponents(),this._bindEvents(),this._finalBuild(),e&&e.length&&e.forEach((t=>this.addSwatch(t)));const{button:u,app:h}=this._root;this._nanopop=O(u,h,{margin:r}),u.setAttribute("role","button"),u.setAttribute("aria-label",this._t("btn:toggle"));const d=this;this._setupAnimationFrame=requestAnimationFrame((function e(){if(!h.offsetWidth)return requestAnimationFrame(e);d.setColor(t.default),d._rePositioningPicker(),t.defaultRepresentation&&(d._representation=t.defaultRepresentation,d.setColorRepresentation(d._representation)),t.showAlways&&d.show(),d._initializingActive=false,d._emit("init");}));}static create=t=>new E(t);_preBuild(){const{options:t}=this;for(const e of ["el","container"])t[e]=c(t[e]);this._root=(t=>{const{components:e,useAsButton:o,inline:n,appClass:i,theme:s,lockOpacity:r}=t.options,l=t=>t?"":'style="display:none" hidden',c=e=>t._t(e),p=a(`\n      <div :ref="root" class="pickr">\n\n        ${o?"":'<button type="button" :ref="button" class="pcr-button"></button>'}\n\n        <div :ref="app" class="pcr-app ${i||""}" data-theme="${s}" ${n?'style="position: unset"':""} aria-label="${c("ui:dialog")}" role="window">\n          <div class="pcr-selection" ${l(e.palette)}>\n            <div :obj="preview" class="pcr-color-preview" ${l(e.preview)}>\n              <button type="button" :ref="lastColor" class="pcr-last-color" aria-label="${c("btn:last-color")}"></button>\n              <div :ref="currentColor" class="pcr-current-color"></div>\n            </div>\n\n            <div :obj="palette" class="pcr-color-palette">\n              <div :ref="picker" class="pcr-picker"></div>\n              <div :ref="palette" class="pcr-palette" tabindex="0" aria-label="${c("aria:palette")}" role="listbox"></div>\n            </div>\n\n            <div :obj="hue" class="pcr-color-chooser" ${l(e.hue)}>\n              <div :ref="picker" class="pcr-picker"></div>\n              <div :ref="slider" class="pcr-hue pcr-slider" tabindex="0" aria-label="${c("aria:hue")}" role="slider"></div>\n            </div>\n\n            <div :obj="opacity" class="pcr-color-opacity" ${l(e.opacity)}>\n              <div :ref="picker" class="pcr-picker"></div>\n              <div :ref="slider" class="pcr-opacity pcr-slider" tabindex="0" aria-label="${c("aria:opacity")}" role="slider"></div>\n            </div>\n          </div>\n\n          <div class="pcr-swatches ${e.palette?"":"pcr-last"}" :ref="swatches"></div>\n\n          <div :obj="interaction" class="pcr-interaction" ${l(Object.keys(e.interaction).length)}>\n            <input :ref="result" class="pcr-result" type="text" spellcheck="false" ${l(e.interaction.input)} aria-label="${c("aria:input")}">\n\n            <input :arr="options" class="pcr-type" data-type="HEXA" value="${r?"HEX":"HEXA"}" type="button" ${l(e.interaction.hex)}>\n            <input :arr="options" class="pcr-type" data-type="RGBA" value="${r?"RGB":"RGBA"}" type="button" ${l(e.interaction.rgba)}>\n            <input :arr="options" class="pcr-type" data-type="HSLA" value="${r?"HSL":"HSLA"}" type="button" ${l(e.interaction.hsla)}>\n            <input :arr="options" class="pcr-type" data-type="HSVA" value="${r?"HSV":"HSVA"}" type="button" ${l(e.interaction.hsva)}>\n            <input :arr="options" class="pcr-type" data-type="CMYK" value="CMYK" type="button" ${l(e.interaction.cmyk)}>\n\n            <input :ref="save" class="pcr-save" value="${c("btn:save")}" type="button" ${l(e.interaction.save)} aria-label="${c("aria:btn:save")}">\n            <input :ref="cancel" class="pcr-cancel" value="${c("btn:cancel")}" type="button" ${l(e.interaction.cancel)} aria-label="${c("aria:btn:cancel")}">\n            <input :ref="clear" class="pcr-clear" value="${c("btn:clear")}" type="button" ${l(e.interaction.clear)} aria-label="${c("aria:btn:clear")}">\n          </div>\n        </div>\n      </div>\n    `),u=p.interaction;return u.options.find((t=>!t.hidden&&!t.classList.add("active"))),u.type=()=>u.options.find((t=>t.classList.contains("active"))),p})(this),t.useAsButton&&(this._root.button=t.el),t.container.appendChild(this._root.root);}_finalBuild(){const t=this.options,e=this._root;if(t.container.removeChild(e.root),t.inline){const o=t.el.parentElement;t.el.nextSibling?o.insertBefore(e.app,t.el.nextSibling):o.appendChild(e.app);}else t.container.appendChild(e.app);t.useAsButton?t.inline&&t.el.remove():t.el.parentNode.replaceChild(e.root,t.el),t.disabled&&this.disable(),t.comparison||(e.button.style.transition="none",t.useAsButton||(e.preview.lastColor.style.transition="none")),this.hide();}_buildComponents(){const t=this,e=this.options.components,o=(t.options.sliders||"v").repeat(2),[n,i]=o.match(/^[vh]+$/g)?o:[],s=()=>this._color||(this._color=this._lastColor.clone()),r={palette:C({element:t._root.palette.picker,wrapper:t._root.palette.palette,onstop:()=>t._emit("changestop","slider",t),onchange(o,n){if(!e.palette)return;const i=s(),{_root:r,options:a}=t,{lastColor:l,currentColor:c}=r.preview;t._recalc&&(i.s=100*o,i.v=100-100*n,i.v<0&&(i.v=0),t._updateOutput("slider"));const p=i.toRGBA().toString(0);this.element.style.background=p,this.wrapper.style.background=`\n                        linear-gradient(to top, rgba(0, 0, 0, ${i.a}), transparent),\n                        linear-gradient(to left, hsla(${i.h}, 100%, 50%, ${i.a}), rgba(255, 255, 255, ${i.a}))\n                    `,a.comparison?a.useAsButton||t._lastColor||l.style.setProperty("--pcr-color",p):(r.button.style.setProperty("--pcr-color",p),r.button.classList.remove("clear"));const u=i.toHEXA().toString();for(const{el:e,color:o}of t._swatchColors)e.classList[u===o.toHEXA().toString()?"add":"remove"]("pcr-active");c.style.setProperty("--pcr-color",p);}}),hue:C({lock:"v"===i?"h":"v",element:t._root.hue.picker,wrapper:t._root.hue.slider,onstop:()=>t._emit("changestop","slider",t),onchange(o){if(!e.hue||!e.palette)return;const n=s();t._recalc&&(n.h=360*o),this.element.style.backgroundColor=`hsl(${n.h}, 100%, 50%)`,r.palette.trigger();}}),opacity:C({lock:"v"===n?"h":"v",element:t._root.opacity.picker,wrapper:t._root.opacity.slider,onstop:()=>t._emit("changestop","slider",t),onchange(o){if(!e.opacity||!e.palette)return;const n=s();t._recalc&&(n.a=Math.round(100*o)/100),this.element.style.background=`rgba(0, 0, 0, ${n.a})`,r.palette.trigger();}}),selectable:k({elements:t._root.interaction.options,className:"active",onchange(e){t._representation=e.target.getAttribute("data-type").toUpperCase(),t._recalc&&t._updateOutput("swatch");}})};this._components=r;}_bindEvents(){const{_root:t,options:e}=this,o=[i(t.interaction.clear,"click",(()=>this._clearColor())),i([t.interaction.cancel,t.preview.lastColor],"click",(()=>{this.setHSVA(...(this._lastColor||this._color).toHSVA(),true),this._emit("cancel");})),i(t.interaction.save,"click",(()=>{!this.applyColor()&&!e.showAlways&&this.hide();})),i(t.interaction.result,["keyup","input"],(t=>{this.setColor(t.target.value,true)&&!this._initializingActive&&(this._emit("change",this._color,"input",this),this._emit("changestop","input",this)),t.stopImmediatePropagation();})),i(t.interaction.result,["focus","blur"],(t=>{this._recalc="blur"===t.type,this._recalc&&this._updateOutput(null);})),i([t.palette.palette,t.palette.picker,t.hue.slider,t.hue.picker,t.opacity.slider,t.opacity.picker],["mousedown","touchstart"],(()=>this._recalc=true),{passive:true})];if(!e.showAlways){const n=e.closeWithKey;o.push(i(t.button,"click",(()=>this.isOpen()?this.hide():this.show())),i(document,"keyup",(t=>this.isOpen()&&(t.key===n||t.code===n)&&this.hide())),i(document,["touchstart","mousedown"],(e=>{this.isOpen()&&!l(e).some((e=>e===t.app||e===t.button))&&this.hide();}),{capture:true}));}if(e.adjustableNumbers){const e={rgba:[255,255,255,1],hsva:[360,100,100,1],hsla:[360,100,100,1],cmyk:[100,100,100,100]};p(t.interaction.result,((t,o,n)=>{const i=e[this.getColorRepresentation().toLowerCase()];if(i){const e=i[n],s=t+(e>=100?1e3*o:o);return s<=0?0:Number((s<e?s:e).toPrecision(3))}return t}));}if(e.autoReposition&&!e.inline){let t=null;const n=this;o.push(i(window,["scroll","resize"],(()=>{n.isOpen()&&(e.closeOnScroll&&n.hide(),null===t?(t=setTimeout((()=>t=null),100),requestAnimationFrame((function e(){n._rePositioningPicker(),null!==t&&requestAnimationFrame(e);}))):(clearTimeout(t),t=setTimeout((()=>t=null),100)));}),{capture:true}));}this._eventBindings=o;}_rePositioningPicker(){const{options:t}=this;if(!t.inline){if(!this._nanopop.update({container:document.body.getBoundingClientRect(),position:t.position})){const t=this._root.app,e=t.getBoundingClientRect();t.style.top=(window.innerHeight-e.height)/2+"px",t.style.left=(window.innerWidth-e.width)/2+"px";}}}_updateOutput(t){const{_root:e,_color:o,options:n}=this;if(e.interaction.type()){const t=`to${e.interaction.type().getAttribute("data-type")}`;e.interaction.result.value="function"==typeof o[t]?o[t]().toString(n.outputPrecision):"";}!this._initializingActive&&this._recalc&&this._emit("change",o,t,this);}_clearColor(t=false){const{_root:e,options:o}=this;o.useAsButton||e.button.style.setProperty("--pcr-color","rgba(0, 0, 0, 0.15)"),e.button.classList.add("clear"),o.showAlways||this.hide(),this._lastColor=null,this._initializingActive||t||(this._emit("save",null),this._emit("clear"));}_parseLocalColor(t){const{values:e,type:o,a:n}=w(t),{lockOpacity:i}=this.options,s=void 0!==n&&1!==n;return e&&3===e.length&&(e[3]=void 0),{values:!e||i&&s?null:e,type:o}}_t(t){return this.options.i18n[t]||E.I18N_DEFAULTS[t]}_emit(t,...e){this._eventListener[t].forEach((t=>t(...e,this)));}on(t,e){return this._eventListener[t].push(e),this}off(t,e){const o=this._eventListener[t]||[],n=o.indexOf(e);return ~n&&o.splice(n,1),this}addSwatch(t){const{values:e}=this._parseLocalColor(t);if(e){const{_swatchColors:t,_root:o}=this,n=A(...e),s=r(`<button type="button" style="--pcr-color: ${n.toRGBA().toString(0)}" aria-label="${this._t("btn:swatch")}"/>`);return o.swatches.appendChild(s),t.push({el:s,color:n}),this._eventBindings.push(i(s,"click",(()=>{this.setHSVA(...n.toHSVA(),true),this._emit("swatchselect",n),this._emit("change",n,"swatch",this);}))),true}return  false}removeSwatch(t){const e=this._swatchColors[t];if(e){const{el:o}=e;return this._root.swatches.removeChild(o),this._swatchColors.splice(t,1),true}return  false}applyColor(t=false){const{preview:e,button:o}=this._root,n=this._color.toRGBA().toString(0);return e.lastColor.style.setProperty("--pcr-color",n),this.options.useAsButton||o.style.setProperty("--pcr-color",n),o.classList.remove("clear"),this._lastColor=this._color.clone(),this._initializingActive||t||this._emit("save",this._color),this}destroy(){cancelAnimationFrame(this._setupAnimationFrame),this._eventBindings.forEach((t=>s(...t))),Object.keys(this._components).forEach((t=>this._components[t].destroy()));}destroyAndRemove(){this.destroy();const{root:t,app:e}=this._root;t.parentElement&&t.parentElement.removeChild(t),e.parentElement.removeChild(e),Object.keys(this).forEach((t=>this[t]=null));}hide(){return !!this.isOpen()&&(this._root.app.classList.remove("visible"),this._emit("hide"),true)}show(){return !this.options.disabled&&!this.isOpen()&&(this._root.app.classList.add("visible"),this._rePositioningPicker(),this._emit("show",this._color),this)}isOpen(){return this._root.app.classList.contains("visible")}setHSVA(t=360,e=0,o=0,n=1,i=false){const s=this._recalc;if(this._recalc=false,t<0||t>360||e<0||e>100||o<0||o>100||n<0||n>1)return  false;this._color=A(t,e,o,n);const{hue:r,opacity:a,palette:l}=this._components;return r.update(t/360),a.update(n),l.update(e/100,1-o/100),i||this.applyColor(),s&&this._updateOutput(),this._recalc=s,true}setColor(t,e=false){if(null===t)return this._clearColor(e),true;const{values:o,type:n}=this._parseLocalColor(t);if(o){const t=n.toUpperCase(),{options:i}=this._root.interaction,s=i.find((e=>e.getAttribute("data-type")===t));if(s&&!s.hidden)for(const t of i)t.classList[t===s?"add":"remove"]("active");return !!this.setHSVA(...o,e)&&this.setColorRepresentation(t)}return  false}setColorRepresentation(t){return t=t.toUpperCase(),!!this._root.interaction.options.find((e=>e.getAttribute("data-type").startsWith(t)&&!e.click()))}getColorRepresentation(){return this._representation}getColor(){return this._color}getSelectedColor(){return this._lastColor}getRoot(){return this._root}disable(){return this.hide(),this.options.disabled=true,this._root.button.classList.add("disabled"),this}enable(){return this.options.disabled=false,this._root.button.classList.remove("disabled"),this}}return e=e.default})()));
			
		} (pickr_min));
		return pickr_min.exports;
	}

	var pickr_minExports = requirePickr_min();
	var Pickr = /*@__PURE__*/getDefaultExportFromCjs(pickr_minExports);

	var CheckSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M9.64 18.952l-5.55-4.861 1.317-1.504 3.951 3.459 8.459-10.948L19.4 6.32 9.64 18.952z\"/>\n    </g>\n</svg>\n";

	var ChevronRightSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M14.586 12L7.543 4.96l1.414-1.42L17.414 12l-8.457 8.46-1.414-1.42L14.586 12z\"/>\n    </g>\n</svg>\n";

	var WestSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2H7.414z\"/>\n    </g>\n</svg>\n";

	const _logger$i = new Logger("component", "page-settings");

	/**
	 * Inserts the GT2 settings menu item into the list of subsettings.
	 */
	function addSettingsMenuEntry() {
	  const selector = "\n        main section[aria-labelledby=root-header] div[role=tablist],\n        main > div > div > div > div:last-child > div[role=tablist],\n        main div[data-testid=loggedOutPrivacySection]";
	  waitForElements(selector, e => {
	    if (!document.querySelector(".gt2-toggle-settings")) {
	      e.insertAdjacentHTML("beforeend", /*html*/"\n                <a class=\"gt2-toggle-settings\" href=\"/settings/gt2\">\n                    <div>\n                        <span>GoodTwitter2</span>\n                        ".concat(ChevronRightSvg, "\n                    </div>\n                </a>"));
	      _logger$i.debug("added gt2 settings menu entry");
	      e.addEventListener("click", event => {
	        let target = event.target;
	        let menuElement = target.closest(".gt2-toggle-settings");

	        // toggle settings display
	        if (menuElement) {
	          event.preventDefault();
	          window.history.pushState({}, "", menuElement.getAttribute("href"));
	          addSettings();
	        }

	        // disable settings display again when clicking on another menu item
	        else hideSettings();
	      });
	    }
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Gets the HTML of a toggle setting.
	 * @param name the name of the setting
	 * @param additionalHtml additional HTML to add between the toggle and the description
	 * @returns the HTML of the toggle setting
	 */
	// settings that also work on the new x.com web app
	const NEW_UI_SETTINGS = ["forceLatest", "forceAllNotifications", "biggerPreviews", "hideTranslateTweetButton", "tweetIconsPullLeft", "hideTweetGrokIcon", "showMediaWithContentWarnings", "hideMoreTweets", "stickySidebars", "smallSidebars", "widerMain", "profileMediaRedirect", "legacyProfile", "hideFollowSuggestions", "hideRelevantPeople", "hideAds", "hideGrokChatButtons", "favoriteLikes", "rosettaIcons", "squareAvatars", "font", "fontStroke", "hideTrends", "leftTrends", "leftSidebarOnly", "colorOverride", "birdIcon", "updateNotifications", "expandTcoShortlinks", "highlightLinkCards"];
	function getSettingToggleHtml(name) {
	  let additionalHtml = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
	  let description = "".concat(name, "Desc");
	  const unsupported = document.documentElement.classList.contains("gt2-new-ui") && !NEW_UI_SETTINGS.includes(name);
	  return /*html*/"\n        <div class=\"gt2-setting ".concat(unsupported ? "gt2-setting-new-ui-unsupported" : "", "\">\n            <div>\n                <span>").concat(getLocalizedString(name), "</span>\n                <div class=\"gt2-setting-toggle ").concat(Settings.get(name) ? "gt2-active" : "", "\" data-setting-name=\"").concat(name, "\">\n                    <div class=\"gt2-icon-hover-dummy\"></div>\n                    <div>").concat(CheckSvg, "</div>\n              </div>\n            </div>\n            ").concat(unsupported ? /*html*/"<span class=\"gt2-setting-new-ui-note\">".concat(getLocalizedString("settingNotOnNewUi"), "</span>") : "", "\n            ").concat(additionalHtml, "\n            ").concat(hasLocalizedString(description) ? /*html*/"<span>".concat(getLocalizedString(description), "</span>") : "", "\n        </div>");
	}

	/**
	 * Gets the HTML of a selection setting.
	 * @param settingName the name of the setting
	 * @param options the options of the setting
	 * @returns the HTML of the selection setting
	 */
	function getSettingSelectionHtml(settingName, options) {
	  let html = "";
	  for (let [index, option] of options.entries()) {
	    let sel = Math.pow(2, index);
	    let isActive = (Settings.get(settingName) & sel) == sel;
	    html += /*html*/"\n            <div>\n                <span>".concat(getLocalizedString(option), "</span>\n                <div class=\"gt2-setting-toggle ").concat(isActive ? "gt2-active" : "", "\" data-sel=\"").concat(sel, "\">\n                    <div class=\"gt2-icon-hover-dummy\"></div>\n                    <div>").concat(CheckSvg, "</div>\n                </div>\n            </div>");
	  }
	  return /*html*/"<div data-setting-name=\"".concat(settingName, "\">").concat(html, "</div>");
	}

	/**
	 * Gets the HTML of the font setting, of which exactly one choice is active.
	 * @option font
	 * @returns the HTML of the setting
	 */
	function getFontSettingHtml() {
	  const choices = FONTS.map(font => /*html*/"\n        <div\n            class=\"gt2-setting-radio ".concat(Settings.get("font") == font ? "gt2-active" : "", "\"\n            role=\"radio\"\n            aria-checked=\"").concat(Settings.get("font") == font, "\"\n            tabindex=\"0\"\n            data-font=\"").concat(font, "\"\n        >\n            <div></div>\n            <span>").concat(getLocalizedString("font".concat(font.charAt(0).toUpperCase()).concat(font.slice(1))), "\n                ").concat(font == "classic" ? /*html*/"<small>".concat(CLASSIC_FONTS, "</small>") : "", "\n            </span>\n        </div>"));
	  return /*html*/"\n        <div class=\"gt2-setting\">\n            <div><span>".concat(getLocalizedString("font"), "</span></div>\n            <span>").concat(getLocalizedString("fontDesc"), "</span>\n            <div class=\"gt2-setting-radios\" role=\"radiogroup\">").concat(choices.join(""), "</div>\n            <div class=\"gt2-setting-input\" data-setting-name=\"fontOverrideValue\">\n                <input type=\"text\">\n            </div>\n        </div>");
	}

	/**
	 * Gets the HTML of the GT2 settings page.
	 * @returns the HTML of the settings page
	 */
	function getSettingsHtml() {
	  return /*html*/"\n        <div class=\"gt2-settings-header\">\n            <div class=\"gt2-settings-back\">\n                <div class=\"gt2-icon-hover-dummy\"></div>\n                ".concat(WestSvg, "\n            </div>\n            GoodTwitter2 v").concat(GM_info.script.version, "\n        </div>\n        <div class=\"gt2-settings\">\n            <div class=\"gt2-settings-sub-header\">").concat(getLocalizedString("settingsHeaderTimeline"), "</div>\n            ").concat(getSettingToggleHtml("forceLatest"), "\n            ").concat(getSettingToggleHtml("forceAllNotifications"), "\n            ").concat(getSettingToggleHtml("biggerPreviews"), "\n            <div class=\"gt2-settings-separator\"></div>\n\n            <div class=\"gt2-settings-sub-header\">").concat(getLocalizedString("statsTweets"), "</div>\n            ").concat(getSettingToggleHtml("hideMoreTweets"), "\n            ").concat(getSettingToggleHtml("expandTcoShortlinks"), "\n            ").concat(getSettingToggleHtml("highlightLinkCards"), "\n            ").concat(getSettingToggleHtml("favoriteLikes"), "\n            ").concat(getSettingToggleHtml("rosettaIcons"), "\n            ").concat(getSettingToggleHtml("tweetIconsPullLeft"), "\n            ").concat(getSettingToggleHtml("hideTweetGrokIcon"), "\n            ").concat(getSettingToggleHtml("showMediaWithContentWarnings", /*html*/"\n                <div\n                    data-multi-selection-name=\"showMediaWithContentWarningsBox\"\n                    class=\"gt2-settings-multi-selection ".concat(Settings.get("showMediaWithContentWarnings") ? "" : "gt2-hidden", "\"\n                >\n                    ").concat(getSettingSelectionHtml("showMediaWithContentWarningsSel", ["contentWarningNudity", "contentWarningViolence", "contentWarningSensitiveContent"]), "\n                </div>")), "\n            ").concat(getSettingToggleHtml("hideTranslateTweetButton"), "\n            <div class=\"gt2-settings-separator\"></div>\n\n            <div class=\"gt2-settings-sub-header\">").concat(getLocalizedString("settingsHeaderSidebars"), "</div>\n            ").concat(getSettingToggleHtml("stickySidebars"), "\n            ").concat(getSettingToggleHtml("smallSidebars"), "\n            ").concat(getSettingToggleHtml("hideTrends"), "\n            ").concat(getSettingToggleHtml("leftTrends"), "\n            ").concat(getSettingToggleHtml("leftSidebarOnly"), "\n            <div class=\"gt2-settings-separator\"></div>\n\n            <div class=\"gt2-settings-sub-header\">").concat(getLocalizedString("navProfile"), "</div>\n            ").concat(getSettingToggleHtml("legacyProfile"), "\n            ").concat(getSettingToggleHtml("squareAvatars"), "\n            ").concat(getSettingToggleHtml("profileMediaRedirect"), "\n            <div class=\"gt2-settings-separator\"></div>\n\n            <div class=\"gt2-settings-sub-header\">\n                ").concat(getLocalizedString("settingsHeaderGlobalLook"), "\n            </div>\n            ").concat(getSettingToggleHtml("widerMain", /*html*/"\n                <div class=\"gt2-setting-input\" data-setting-name=\"widerMainWidth\">\n                    <input type=\"number\" min=\"".concat(MIN_MAIN_WIDTH, "\" max=\"").concat(MAX_MAIN_WIDTH, "\" step=\"10\" value=\"").concat(Settings.get("widerMainWidth"), "\">px\n                </div>")), "\n            ").concat(getFontSettingHtml(), "\n            ").concat(getSettingToggleHtml("fontStroke", /*html*/"\n                <div class=\"gt2-setting-input\" data-setting-name=\"fontStrokeValue\">\n                    <input type=\"number\" min=\"0\" max=\"2\" step=\"0.1\" value=\"".concat(Settings.get("fontStrokeValue"), "\">px\n                </div>")), "\n            ").concat(getSettingToggleHtml("colorOverride", "<div class=\"gt2-pickr\"></div>"), "\n            ").concat(getSettingToggleHtml("hideFollowSuggestions", /*html*/"\n                <div\n                    data-multi-selection-name=\"hideFollowSuggestionsBox\"\n                    class=\"gt2-settings-multi-selection ".concat(Settings.get("hideFollowSuggestions") ? "" : "gt2-hidden", "\"\n                >\n                <div>\n                    <div class=\"gt2-settings-selection-header\">\n                        ").concat(getLocalizedString("panelCenterTimeline"), "\n                    </div>\n                    ").concat(getSettingSelectionHtml("hideFollowSuggestionsTimelineSel", ["users", "topics", "navLists"]), "\n                </div>\n\n                <div>\n                    <div class=\"gt2-settings-selection-header\">\n                        ").concat(getLocalizedString("panelRight"), "\n                    </div>\n                    ").concat(getSettingSelectionHtml("hideFollowSuggestionsSidebarSel", ["users", "topics"]), "\n                </div>\n\n                <div>\n                    <div class=\"gt2-settings-selection-header\">\n                        ").concat(getLocalizedString("panelCenterProfile"), "\n                    </div>\n                    ").concat(getSettingSelectionHtml("hideFollowSuggestionsProfileSel", ["users"]), "\n                </div>\n            </div>")), "\n            ").concat(getSettingToggleHtml("hideRelevantPeople", /*html*/"\n                <div\n                    data-multi-selection-name=\"hideRelevantPeopleBox\"\n                    class=\"gt2-settings-multi-selection ".concat(Settings.get("hideRelevantPeople") ? "" : "gt2-hidden", "\"\n                >\n                    ").concat(getSettingSelectionHtml("hideRelevantPeopleSel", ["panelCenter", "panelRight"]), "\n                </div>")), "\n            ").concat(getSettingToggleHtml("hideAds"), "\n            ").concat(getSettingToggleHtml("hideGrokChatButtons"), "\n            ").concat(getSettingToggleHtml("birdIcon"), "\n            <div class=\"gt2-settings-separator\"></div>\n\n            <div class=\"gt2-settings-sub-header\">").concat(getLocalizedString("settingsHeaderOther"), "</div>\n            ").concat(getSettingToggleHtml("updateNotifications"), "\n        </div>");
	}

	/**
	 * Adds the GT2 settings.
	 * TODO (does not yet work on screens smaller than 1050px)
	 */
	function addSettings() {
	  if (document.querySelector(".gt2-settings")) {
	    document.querySelectorAll(".gt2-settings-header, .gt2-settings").forEach(e => e.classList.remove("gt2-hidden"));
	    return;
	  }
	  waitForElements("main a[href=\"/settings/about\"]", () => {
	    // add gt2 settings html to page
	    let settingsContainer = document.querySelector("main section[aria-labelledby=detail-header]");
	    if (settingsContainer) {
	      renderSettings(settingsContainer, "afterbegin");
	    } else {
	      settingsContainer = document.querySelector("main > div > div > div");
	      settingsContainer.insertAdjacentHTML("beforeend", "<section></section>");
	      renderSettings(settingsContainer.lastElementChild, "afterbegin");
	    }
	    _logger$i.debug("added gt2 settings to ", settingsContainer);
	  });
	}

	/**
	 * Inserts the GT2 settings (header and settings list) and attaches their event handlers.
	 * @param container the element to insert the settings into
	 * @param position where to insert them
	 */
	function renderSettings(container, position) {
	  var _document$querySelect;
	  container.insertAdjacentHTML(position, getSettingsHtml());

	  // add color pickr
	  initializeColorPickr();

	  // disable toggles
	  disableTogglesIfNeeded();

	  // event handlers

	  // click on the back button
	  (_document$querySelect = document.querySelector(".gt2-settings-back")) === null || _document$querySelect === void 0 || _document$querySelect.addEventListener("click", () => window.history.back());

	  // handler for the toggles
	  document.querySelectorAll(".gt2-setting-toggle").forEach(e => e.addEventListener("click", toggleClickHandler));

	  // handler for the font choices
	  document.querySelectorAll(".gt2-setting-radio").forEach(e => {
	    e.addEventListener("click", () => selectFont(e.getAttribute("data-font")));
	    e.addEventListener("keydown", event => {
	      if (event.key == " " || event.key == "Enter") {
	        event.preventDefault();
	        selectFont(e.getAttribute("data-font"));
	      }
	    });
	  });

	  // set as a property, because a font name can have quotes
	  document.querySelectorAll("[data-setting-name=fontOverrideValue] input").forEach(e => e.value = Settings.get("fontOverrideValue"));

	  // handler for inputs
	  document.querySelectorAll(".gt2-setting-input input").forEach(e => e.addEventListener("input", inputHandler));
	}

	/**
	 * Hides the GT2 settings.
	 */
	function hideSettings() {
	  document.querySelectorAll(".gt2-settings-header, .gt2-settings").forEach(e => e.classList.add("gt2-hidden"));
	}

	/**
	 * Initializes the color pickr.
	 */
	function initializeColorPickr() {
	  Pickr.create({
	    el: ".gt2-pickr",
	    theme: "classic",
	    lockOpacity: true,
	    useAsButton: true,
	    appClass: "gt2-color-override-pickr",
	    inline: true,
	    default: "rgb(".concat(Settings.get("colorOverrideValue"), ")"),
	    components: {
	      preview: true,
	      hue: true,
	      interaction: {
	        hex: true,
	        rgba: true,
	        hsla: true,
	        hsva: true,
	        cmyk: true,
	        input: true
	      }
	    }
	  }).on("change", color => {
	    let val = color.toRGBA().toString(0).slice(5, -4);
	    Settings.set("colorOverrideValue", val);
	    _logger$i.debug("color picked: ".concat(val));
	  });
	  _logger$i.debug("color pickr initialized.");
	}

	/**
	 * Disables toggles and elements if they are not needed.
	 */
	function disableTogglesIfNeeded() {
	  var _document$querySelect2;
	  // other trend related toggles are not needed when the trends are disabled
	  document.querySelectorAll("div[data-setting-name=leftTrends]").forEach(e => {
	    let isDisabled = e.classList.contains("gt2-disabled");
	    if (Settings.get("hideTrends") && !isDisabled) {
	      e.classList.add("gt2-disabled");
	      _logger$i.debug("disabled component ", e);
	    } else if (!Settings.get("hideTrends") && isDisabled) {
	      e.classList.remove("gt2-disabled");
	      _logger$i.debug("enabled component ", e);
	    }
	  });

	  // @option font: the font name is only needed for a custom font
	  (_document$querySelect2 = document.querySelector("[data-setting-name=fontOverrideValue]")) === null || _document$querySelect2 === void 0 || _document$querySelect2.classList.toggle("gt2-hidden", Settings.get("font") != "custom");

	  // @option widerMain
	  hideBasedOnToggle("widerMain", "[data-setting-name=widerMainWidth]");

	  // @option fontStroke
	  hideBasedOnToggle("fontStroke", "[data-setting-name=fontStrokeValue]");

	  // @option colorOverride: hide color input if colorOverride is disabled
	  hideBasedOnToggle("colorOverride", ".gt2-color-override-pickr");

	  // @option hideFollowSuggestions
	  hideBasedOnToggle("hideFollowSuggestions", "[data-multi-selection-name=hideFollowSuggestionsBox]");

	  // @option hideRelevantPeople
	  hideBasedOnToggle("hideRelevantPeople", "[data-multi-selection-name=hideRelevantPeopleBox]");

	  // @option showMediaWithContentWarnings
	  hideBasedOnToggle("showMediaWithContentWarnings", "[data-multi-selection-name=showMediaWithContentWarningsBox]");
	}

	/**
	 * Hides elements based on the state of a toggle.
	 * @param toggle the name of the toggle
	 * @param selector the selector of the element to hide
	 */
	function hideBasedOnToggle(toggle, selector) {
	  let target = document.querySelector(selector);
	  if (!target) {
	    _logger$i.warn("Element with selector \"".concat(selector, "\" does not exist (yet)"));
	    return;
	  }
	  let isHidden = target.classList.contains("gt2-hidden");
	  if (Settings.get(toggle) && isHidden) {
	    target.classList.remove("gt2-hidden");
	    _logger$i.debug("revealed component ", target);
	  } else if (!Settings.get(toggle) && !isHidden) {
	    target.classList.add("gt2-hidden");
	    _logger$i.debug("hid component ", target);
	  }
	}

	/**
	 * Handler for click events on a toggle.
	 * @param event the mouse event
	 */
	function toggleClickHandler(event) {
	  let toggle = event.target;
	  toggle = toggle.closest(".gt2-setting-toggle");

	  // disabled
	  if (toggle.classList.contains("gt2-disabled")) return;

	  // ui
	  toggle.classList.toggle("gt2-active");
	  let settingName = toggle.closest("[data-setting-name]").getAttribute("data-setting-name");
	  let settingSel = toggle.getAttribute("data-sel");

	  // multi selection
	  if (settingSel) {
	    Settings.xor(settingName, parseInt(settingSel));
	    _logger$i.debug("setting selection changed: ".concat(settingName, " = ").concat(Settings.get(settingName)));
	  }

	  // normal toggle
	  else {
	    Settings.toggle(settingName);
	    _logger$i.debug("setting toggled: ".concat(settingName));
	  }

	  // disable toggles if needed
	  disableTogglesIfNeeded();
	}

	/**
	 * Selects a font.
	 * @option font
	 * @param font the font
	 */
	function selectFont(font) {
	  Settings.set("font", font);
	  document.querySelectorAll(".gt2-setting-radio").forEach(e => {
	    const isActive = e.getAttribute("data-font") == font;
	    e.classList.toggle("gt2-active", isActive);
	    e.setAttribute("aria-checked", isActive.toString());
	  });
	  disableTogglesIfNeeded();
	}

	/**
	 * Handler for input events on text fields.
	 * @param event the event
	 */
	function inputHandler(event) {
	  let target = event.target;
	  let settingName = target.closest("[data-setting-name]").getAttribute("data-setting-name");
	  Settings.set(settingName, target.value);
	  _logger$i.debug("setting value changed: ".concat(settingName, " = ").concat(target.value));
	}

	var es_symbol_description = {};

	var hasRequiredEs_symbol_description;

	function requireEs_symbol_description () {
		if (hasRequiredEs_symbol_description) return es_symbol_description;
		hasRequiredEs_symbol_description = 1;
		var $ = require_export();
		var DESCRIPTORS = requireDescriptors();
		var globalThis = requireGlobalThis();
		var uncurryThis = requireFunctionUncurryThis();
		var hasOwn = requireHasOwnProperty();
		var isCallable = requireIsCallable();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var toString = requireToString();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var copyConstructorProperties = requireCopyConstructorProperties();

		var NativeSymbol = globalThis.Symbol;
		var SymbolPrototype = NativeSymbol && NativeSymbol.prototype;

		if (DESCRIPTORS && isCallable(NativeSymbol) && (!('description' in SymbolPrototype) ||
		  // Safari 12 bug
		  NativeSymbol().description !== undefined
		)) {
		  var EmptyStringDescriptionStore = {};
		  // wrap Symbol constructor for correct work with undefined description
		  var SymbolWrapper = function Symbol() {
		    var description = arguments.length < 1 || arguments[0] === undefined ? undefined : toString(arguments[0]);
		    var result = isPrototypeOf(SymbolPrototype, this)
		      // eslint-disable-next-line sonarjs/inconsistent-function-call -- ok
		      ? new NativeSymbol(description)
		      // in Edge 13, String(Symbol(undefined)) === 'Symbol(undefined)'
		      : description === undefined ? NativeSymbol() : NativeSymbol(description);
		    if (description === '') EmptyStringDescriptionStore[result] = true;
		    return result;
		  };

		  copyConstructorProperties(SymbolWrapper, NativeSymbol);
		  SymbolWrapper.prototype = SymbolPrototype;
		  SymbolPrototype.constructor = SymbolWrapper;

		  var NATIVE_SYMBOL = String(NativeSymbol('description detection')) === 'Symbol(description detection)';
		  var thisSymbolValue = uncurryThis(SymbolPrototype.valueOf);
		  var symbolDescriptiveString = uncurryThis(SymbolPrototype.toString);
		  var regexp = /^Symbol\((.*)\)[^)]+$/;
		  var replace = uncurryThis(''.replace);
		  var stringSlice = uncurryThis(''.slice);

		  defineBuiltInAccessor(SymbolPrototype, 'description', {
		    configurable: true,
		    get: function description() {
		      var symbol = thisSymbolValue(this);
		      if (hasOwn(EmptyStringDescriptionStore, symbol)) return '';
		      var string = symbolDescriptiveString(symbol);
		      var desc = NATIVE_SYMBOL ? stringSlice(string, 7, -1) : replace(string, regexp, '$1');
		      return desc === '' ? undefined : desc;
		    }
		  });

		  $({ global: true, constructor: true, forced: true }, {
		    Symbol: SymbolWrapper
		  });
		}
		return es_symbol_description;
	}

	requireEs_symbol_description();

	var es_string_endsWith = {};

	var hasRequiredEs_string_endsWith;

	function requireEs_string_endsWith () {
		if (hasRequiredEs_string_endsWith) return es_string_endsWith;
		hasRequiredEs_string_endsWith = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThisClause();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var toLength = requireToLength();
		var toString = requireToString();
		var notARegExp = requireNotARegexp();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var correctIsRegExpLogic = requireCorrectIsRegexpLogic();
		var IS_PURE = requireIsPure();

		var slice = uncurryThis(''.slice);
		var min = Math.min;

		var CORRECT_IS_REGEXP_LOGIC = correctIsRegExpLogic('endsWith');
		// https://github.com/zloirock/core-js/pull/702
		var MDN_POLYFILL_BUG = !IS_PURE && !CORRECT_IS_REGEXP_LOGIC && !!function () {
		  var descriptor = getOwnPropertyDescriptor(String.prototype, 'endsWith');
		  return descriptor && !descriptor.writable;
		}();

		// `String.prototype.endsWith` method
		// https://tc39.es/ecma262/#sec-string.prototype.endswith
		$({ target: 'String', proto: true, forced: !MDN_POLYFILL_BUG && !CORRECT_IS_REGEXP_LOGIC }, {
		  endsWith: function endsWith(searchString /* , endPosition = @length */) {
		    var that = toString(requireObjectCoercible(this));
		    notARegExp(searchString);
		    var endPosition = arguments.length > 1 ? arguments[1] : undefined;
		    var len = that.length;
		    var end = endPosition === undefined ? len : min(toLength(endPosition), len);
		    var search = toString(searchString);
		    return slice(that, end - search.length, end) === search;
		  }
		});
		return es_string_endsWith;
	}

	requireEs_string_endsWith();

	var es_string_trimStart = {};

	var es_string_trimLeft = {};

	var stringTrimStart;
	var hasRequiredStringTrimStart;

	function requireStringTrimStart () {
		if (hasRequiredStringTrimStart) return stringTrimStart;
		hasRequiredStringTrimStart = 1;
		var $trimStart = requireStringTrim().start;
		var forcedStringTrimMethod = requireStringTrimForced();

		// `String.prototype.{ trimStart, trimLeft }` method
		// https://tc39.es/ecma262/#sec-string.prototype.trimstart
		// https://tc39.es/ecma262/#String.prototype.trimleft
		stringTrimStart = forcedStringTrimMethod('trimStart') ? function trimStart() {
		  return $trimStart(this);
		// eslint-disable-next-line es/no-string-prototype-trimstart-trimend -- safe
		} : ''.trimStart;
		return stringTrimStart;
	}

	var hasRequiredEs_string_trimLeft;

	function requireEs_string_trimLeft () {
		if (hasRequiredEs_string_trimLeft) return es_string_trimLeft;
		hasRequiredEs_string_trimLeft = 1;
		var $ = require_export();
		var trimStart = requireStringTrimStart();

		// `String.prototype.trimLeft` method
		// https://tc39.es/ecma262/#sec-string.prototype.trimleft
		// eslint-disable-next-line es/no-string-prototype-trimleft-trimright -- safe
		$({ target: 'String', proto: true, name: 'trimStart', forced: ''.trimLeft !== trimStart }, {
		  trimLeft: trimStart
		});
		return es_string_trimLeft;
	}

	var hasRequiredEs_string_trimStart;

	function requireEs_string_trimStart () {
		if (hasRequiredEs_string_trimStart) return es_string_trimStart;
		hasRequiredEs_string_trimStart = 1;
		// TODO: Remove this line from `core-js@4`
		requireEs_string_trimLeft();
		var $ = require_export();
		var trimStart = requireStringTrimStart();

		// `String.prototype.trimStart` method
		// https://tc39.es/ecma262/#sec-string.prototype.trimstart
		// eslint-disable-next-line es/no-string-prototype-trimstart-trimend -- safe
		$({ target: 'String', proto: true, name: 'trimStart', forced: ''.trimStart !== trimStart }, {
		  trimStart: trimStart
		});
		return es_string_trimStart;
	}

	requireEs_string_trimStart();

	const _logger$h = new Logger("component", "profile");

	/** How long to wait for the tabs of a profile. */
	const TABS_TIMEOUT$1 = 8000;

	/**
	 * When going from one profile to another, the app reuses the elements. If both have the same
	 * structure (e.g. both are verified), only the texts change.
	 */
	const PROFILE_OBSERVER_OPTIONS = {
	  characterData: true,
	  subtree: true
	};

	/** The user whose data is in the legacy layout. */
	let _legacyProfileUser = null;
	/** The element that data was read from. */
	let _legacyProfileSource = null;

	/** The last visited profile (see openMediaTabOfProfile). */
	let _lastProfile = null;
	let _stopMediaTab = null;
	function initializeProfile() {
	  _logger$h.debug("initializing profile page");
	  addLegacyProfileHeaderSkeleton();

	  // these check their settings themselves, so that changes work without a reload
	  rebuildLegacyProfilePage();
	  expandProfileTcoShortlinks();
	  updateLegacyProfileLayout();
	  Settings.onChange(key => {
	    if (key == "legacyProfile") updateLegacyProfileLayout();
	  });
	}

	/**
	 * Turns the legacy layout on only while its data belongs to the opened profile.
	 * Otherwise the page would have an empty banner until (or in case of an error: although) the
	 * profile isn't loaded.
	 * @option legacyProfile
	 */
	function updateLegacyProfileLayout() {
	  var _legacyProfileSource2, _location$pathname$sp;
	  // the page of a revisited profile has to load again, too
	  if (document.body.dataset.pageType != "profile") _legacyProfileUser = null;
	  // unless it only was covered by a dialog that has its own page
	  else if (_legacyProfileUser == null && (_legacyProfileSource2 = _legacyProfileSource) !== null && _legacyProfileSource2 !== void 0 && _legacyProfileSource2.element.isConnected) _legacyProfileUser = _legacyProfileSource.user;
	  const active = Settings.get("legacyProfile") && _legacyProfileUser != null && _legacyProfileUser == ((_location$pathname$sp = location.pathname.split("/")[1]) === null || _location$pathname$sp === void 0 ? void 0 : _location$pathname$sp.toLowerCase());
	  if (document.body.classList.contains("gt2-opt-legacy-profile") != active) document.body.classList.toggle("gt2-opt-legacy-profile", active);
	}

	/**
	 * Opens the media tab when a profile page is visited.
	 * The other tabs stay reachable: it runs again only after leaving the profile,
	 * and not when coming back with the back button.
	 * @param traversed whether the page was opened with the back or forward button
	 * @option profileMediaRedirect
	 */
	function openMediaTabOfProfile(traversed) {
	  var _stopMediaTab2, _name$toLowerCase;
	  (_stopMediaTab2 = _stopMediaTab) === null || _stopMediaTab2 === void 0 || _stopMediaTab2();
	  _stopMediaTab = null;

	  // dialogs and photos open over the profile
	  const [name, tab] = location.pathname.split("/").filter(p => p.length > 0);
	  if (onModal() || ["photo", "header_photo"].includes(tab)) return;
	  const isProfile = document.body.dataset.pageType == "profile" || ["followers", "verified_followers", "followers_you_follow", "following"].includes(tab);
	  const profile = isProfile ? (_name$toLowerCase = name === null || name === void 0 ? void 0 : name.toLowerCase()) !== null && _name$toLowerCase !== void 0 ? _name$toLowerCase : null : null;
	  const isNewVisit = profile != null && profile != _lastProfile && !traversed;
	  _lastProfile = profile;
	  if (!isNewVisit || tab || !Settings.get("profileMediaRedirect")) return;
	  const abortController = new AbortController();
	  const timeout = setTimeout(() => {
	    var _stopMediaTab3;
	    return (_stopMediaTab3 = _stopMediaTab) === null || _stopMediaTab3 === void 0 ? void 0 : _stopMediaTab3();
	  }, TABS_TIMEOUT$1);
	  _stopMediaTab = () => {
	    abortController.abort();
	    clearTimeout(timeout);
	  };
	  waitForElements("main [role=tab][href=\"/".concat(name, "/media\" i][aria-selected=false]"), e => {
	    _logger$h.debug("opening the media tab");
	    // replace the history entry, so that the back button leaves the profile
	    navigate(e.getAttribute("href"), true);
	  }, {
	    signal: abortController.signal
	  });
	}

	/**
	 * Checks for t.co shortlinks in the normal profile page and expands them.
	 */
	function expandProfileTcoShortlinks() {
	  let urls = [];
	  watchForElementChanges("[data-testid=UserName]", userNameElement => {
	    var _userInfo$entities$ur, _userInfo$entities$ur2, _userInfo$entities$de, _userInfo$entities$de2;
	    if (Settings.get("legacyProfile") || !Settings.get("expandTcoShortlinks")) return;
	    const userInfo = getReactPropByName(userNameElement, "user", true);
	    if (!userInfo) return;
	    urls = ((_userInfo$entities$ur = (_userInfo$entities$ur2 = userInfo.entities.url) === null || _userInfo$entities$ur2 === void 0 ? void 0 : _userInfo$entities$ur2.urls) !== null && _userInfo$entities$ur !== void 0 ? _userInfo$entities$ur : []).concat((_userInfo$entities$de = (_userInfo$entities$de2 = userInfo.entities.description) === null || _userInfo$entities$de2 === void 0 ? void 0 : _userInfo$entities$de2.urls) !== null && _userInfo$entities$de !== void 0 ? _userInfo$entities$de : []);

	    // links that the app reused from the last profile
	    document.querySelectorAll("[data-testid=UserName] ~ * a[href*=\"//t.co/\"]").forEach(anchor => expandTcoShortlink(anchor, urls));
	  }, {
	    waitOnce: false,
	    mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
	  });
	  waitForElements("[data-testid=UserName] ~ * a", anchor => {
	    if (!Settings.get("legacyProfile") && Settings.get("expandTcoShortlinks")) expandTcoShortlink(anchor, urls);
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Adds the skeleton HTML of the legacy profile layout to the DOM.
	 * The app renders everything again when the theme is changed, so it can be needed more than once.
	 */
	function addLegacyProfileHeaderSkeleton() {
	  waitForElements("header", header => {
	    if (document.querySelector(".gt2-legacy-profile-banner")) return;
	    header.insertAdjacentHTML("afterend", /*html*/"\n            <div class=\"gt2-legacy-profile-banner\">\n                <img src=\"\" alt=\"\" />\n            </div>\n            <div class=\"gt2-legacy-profile-nav\">\n                <div class=\"gt2-legacy-profile-nav-left\">\n                    <div class=\"gt2-legacy-profile-nav-avatar\">\n                        <img src=\"\" alt=\"\" />\n                    </div>\n                    <div>\n                        <div class=\"gt2-legacy-profile-name\"></div>\n                        <div class=\"gt2-legacy-profile-screen-name-wrap\">\n                            <span class=\"gt2-legacy-profile-screen-name\"></span>\n                            <span class=\"gt2-legacy-profile-follows-you\"></span>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"gt2-legacy-profile-nav-center\">\n                    <a class=\"gt2-legacy-profile-stats-tweets\" href=\"\" title=\"\">\n                        <div>".concat(getLocalizedString("statsTweets"), "</div>\n                        <div data-gt2-stat-content></div>\n                    </a>\n                    <a class=\"gt2-legacy-profile-stats-following\" href=\"\" title=\"\">\n                        <div>").concat(getLocalizedString("statsFollowing"), "</div>\n                        <div data-gt2-stat-content></div>\n                    </a>\n                    <a class=\"gt2-legacy-profile-stats-followers\" href=\"\" title=\"\">\n                        <div>").concat(getLocalizedString("statsFollowers"), "</div>\n                        <div data-gt2-stat-content></div>\n                    </a>\n                    <a class=\"gt2-legacy-profile-stats-likes\" href=\"\" title=\"\">\n                        <div>").concat(getLocalizedString("statsLikes"), "</div>\n                        <div data-gt2-stat-content></div>\n                    </a>\n                </div>\n                <div class=\"gt2-legacy-profile-nav-right\"></div>\n            </div>"));
	    document.querySelector(".gt2-legacy-profile-nav-center").addEventListener("click", event => {
	      var _closest;
	      const href = (_closest = event.target.closest("a")) === null || _closest === void 0 ? void 0 : _closest.getAttribute("href");
	      // let the browser handle new tab/window clicks
	      if (!href || event.ctrlKey || event.metaKey || event.shiftKey || event.button != 0) return;
	      event.preventDefault();
	      navigate(href);
	    });
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Adds data to the legacy profile page skeleton.
	 */
	function rebuildLegacyProfilePage() {
	  var _document$querySelect3;
	  _logger$h.debug("rebuilding legacy profile page");
	  let userInfo;
	  watchForMultipleElementChanges("[data-testid=UserName]", ".gt2-legacy-profile-info", userNameElement => {
	    var _userInfo$profile_ban, _document$querySelect2;
	    if (!Settings.get("legacyProfile")) return;
	    userInfo = getReactPropByName(userNameElement, "user", true);
	    if (!userInfo) return;
	    _logger$h.debug("found changed userName element", userInfo);

	    // avatar
	    const avatarElement = document.querySelector(".gt2-legacy-profile-nav-avatar");
	    avatarElement.querySelector("img").setAttribute("src", userInfo.profile_image_url_https.replace(REGEX.AVATAR_SUFFIX, "_400x400"));

	    // banner
	    document.querySelector(".gt2-legacy-profile-banner img").setAttribute("src", (_userInfo$profile_ban = userInfo.profile_banner_url) !== null && _userInfo$profile_ban !== void 0 ? _userInfo$profile_ban : "");

	    // name
	    const nameElement = userNameElement.querySelector(":scope > div:nth-child(1) > div > div:nth-child(1) > div");
	    document.querySelectorAll(".gt2-legacy-profile-name").forEach(e => e.replaceChildren(nameElement.cloneNode(true)));

	    // screenName
	    document.querySelectorAll(".gt2-legacy-profile-screen-name").forEach(e => e.replaceChildren(userInfo.screen_name));

	    // follows you
	    const followsYouElement = userNameElement.querySelector("[data-testid=userFollowIndicator]");
	    document.querySelectorAll(".gt2-legacy-profile-follows-you").forEach(e => {
	      var _followsYouElement$cl;
	      return e.replaceChildren((_followsYouElement$cl = followsYouElement === null || followsYouElement === void 0 ? void 0 : followsYouElement.cloneNode(true)) !== null && _followsYouElement$cl !== void 0 ? _followsYouElement$cl : "");
	    });

	    // stats
	    const statData = [{
	      selector: ".gt2-legacy-profile-stats-tweets",
	      href: "/".concat(userInfo.screen_name),
	      count: userInfo.statuses_count
	    }, {
	      selector: ".gt2-legacy-profile-stats-following",
	      href: "/".concat(userInfo.screen_name, "/following"),
	      count: userInfo.friends_count
	    }, {
	      selector: ".gt2-legacy-profile-stats-followers",
	      href: "/".concat(userInfo.screen_name, "/followers"),
	      count: userInfo.followers_count
	    }, {
	      selector: ".gt2-legacy-profile-stats-likes",
	      href: "/".concat(userInfo.screen_name, "/likes"),
	      count: userInfo.favourites_count
	    }];
	    for (const {
	      selector,
	      href,
	      count
	    } of statData) {
	      const anchor = document.querySelector(selector);
	      // the likes of other users aren't public anymore, x.com would go back to the profile
	      if (href.endsWith("/likes") && userInfo.screen_name != getCurrentUserInfo().screenName) anchor.removeAttribute("href");else anchor.setAttribute("href", href);
	      anchor.setAttribute("title", count.humanize());
	      anchor.querySelector("[data-gt2-stat-content]").replaceChildren(count.humanizeShort());
	    }

	    // description (empty)
	    if (!userInfo.description || userInfo.description == "") {
	      var _document$querySelect;
	      (_document$querySelect = document.querySelector(".gt2-legacy-profile-description")) === null || _document$querySelect === void 0 || _document$querySelect.replaceChildren("");
	    }

	    // followers you follow (still those of the last profile, if this one has none)
	    if (!document.querySelector("[data-testid=primaryColumn] [href$=\"/followers_you_follow\"]")) (_document$querySelect2 = document.querySelector(".gt2-legacy-profile-followers-you-follow")) === null || _document$querySelect2 === void 0 || _document$querySelect2.replaceChildren();

	    // buttons
	    const buttons = userNameElement.previousElementSibling.querySelector(":scope > :not([data-testid])");
	    if (buttons) {
	      document.querySelector(".gt2-legacy-profile-nav-right").replaceChildren(buttons);
	    }
	    _legacyProfileUser = userInfo.screen_name.toLowerCase();
	    _legacyProfileSource = {
	      element: userNameElement,
	      user: _legacyProfileUser
	    };
	    updateLegacyProfileLayout();
	  }, {
	    waitOnce: false,
	    mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
	  }, {
	    waitOnce: false
	  });

	  // items
	  watchForMultipleElementChanges("[data-testid=primaryColumn] [data-testid=UserProfileHeader_Items]", ".gt2-legacy-profile-items", (source, destination) => {
	    if (!Settings.get("legacyProfile")) return;
	    _logger$h.debug("found items element");
	    destination.replaceChildren(source.cloneNode(true));

	    // go over all links
	    destination.querySelectorAll("a").forEach(a => {
	      if (Settings.get("expandTcoShortlinks")) {
	        var _userInfo$entities$ur3, _userInfo;
	        expandTcoShortlink(a, (_userInfo$entities$ur3 = (_userInfo = userInfo) === null || _userInfo === void 0 || (_userInfo = _userInfo.entities.url) === null || _userInfo === void 0 ? void 0 : _userInfo.urls) !== null && _userInfo$entities$ur3 !== void 0 ? _userInfo$entities$ur3 : []);
	      }
	    });

	    // mocked click handlers
	    const professionalCategory = destination.querySelector("[data-testid=UserProfessionalCategory]");
	    if (professionalCategory) {
	      addClickHandlerToMockElement(professionalCategory, source.querySelector("[data-testid=UserProfessionalCategory] [role=button]"));
	    }
	  }, {
	    waitOnce: false,
	    mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
	  }, {
	    waitOnce: false
	  });

	  // description
	  watchForMultipleElementChanges("[data-testid=primaryColumn] [data-testid=UserDescription]", ".gt2-legacy-profile-description", (source, destination) => {
	    if (!Settings.get("legacyProfile")) return;
	    _logger$h.debug("found description element", source, destination);
	    destination.replaceChildren(source.cloneNode(true));

	    // go over all links
	    destination.querySelectorAll("a").forEach(a => {
	      // expand t.co links
	      if (Settings.get("expandTcoShortlinks")) {
	        var _userInfo$entities$de3, _userInfo2;
	        expandTcoShortlink(a, (_userInfo$entities$de3 = (_userInfo2 = userInfo) === null || _userInfo2 === void 0 || (_userInfo2 = _userInfo2.entities.description) === null || _userInfo2 === void 0 ? void 0 : _userInfo2.urls) !== null && _userInfo$entities$de3 !== void 0 ? _userInfo$entities$de3 : []);
	      }

	      // clicking @user
	      if (a.textContent.trimStart().startsWith("@")) {
	        const href = a.getAttribute("href");
	        const sourceA = source.querySelector("[href=\"".concat(href, "\"]"));
	        const onClick = getReactPropByName(sourceA, "onClick");
	        a.addEventListener("click", onClick);
	      }
	    });
	  }, {
	    waitOnce: false,
	    mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
	  }, {
	    waitOnce: false
	  });

	  // followers you follow
	  (_document$querySelect3 = document.querySelector(".gt2-legacy-profile-followers-you-follow")) === null || _document$querySelect3 === void 0 || _document$querySelect3.replaceChildren("");
	  watchForMultipleElementChanges("[data-testid=primaryColumn] [href$=\"/followers_you_follow\"]", ".gt2-legacy-profile-followers-you-follow", (source, destination) => {
	    if (!Settings.get("legacyProfile") || !source.isConnected) return;
	    _logger$h.debug("found followers you follow element");
	    destination.replaceChildren(source.cloneNode(true));
	  }, {
	    waitOnce: false,
	    mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
	  }, {
	    waitOnce: false
	  });
	}

	const _logger$g = new Logger("paywall");

	/**
	 * Closes the full screen ad for the paid plans that x.com opens by itself after the page was loaded.
	 * Has to run on every location change.
	 *
	 * It is the normal sign-up dialog, opened by a navigation of the app. The history entry says
	 * where it was opened from, so the dialog still works when the user opens it.
	 * @option hideAds
	 * @returns true if the ad was opened and is being closed
	 */
	function closePaywallOnLoad() {
	  var _state$state$referrin, _state$state;
	  if (location.pathname != "/i/premium_sign_up" || !Settings.get("hideAds")) return false;

	  // new ui: { referring_page }, classic ui: { key, state: { referring_page } }
	  const state = pageView(history).state;
	  if (((_state$state$referrin = state === null || state === void 0 || (_state$state = state.state) === null || _state$state === void 0 ? void 0 : _state$state.referring_page) !== null && _state$state$referrin !== void 0 ? _state$state$referrin : state === null || state === void 0 ? void 0 : state.referring_page) != "web_app_load") return false;

	  // the dialog may be rendered for a moment, so it is hidden by css until it is gone
	  const root = document.documentElement;
	  root.setAttribute("data-gt2-closing-paywall", "");
	  setTimeout(() => root.removeAttribute("data-gt2-closing-paywall"), 1000);
	  history.back();
	  _logger$g.debug("closed the ad for the paid plans");
	  return true;
	}

	const _logger$f = new Logger("timeline");
	let _stopLatestTweets = null;

	/**
	 * Enables the "Latest Tweets" timeline mode.
	 * Has to be called on every location change, so that it stops after leaving the home page.
	 * @option forceLatest
	 */
	function enableLatestTweets() {
	  var _stopLatestTweets2;
	  (_stopLatestTweets2 = _stopLatestTweets) === null || _stopLatestTweets2 === void 0 || _stopLatestTweets2.abort();
	  _stopLatestTweets = null;
	  if (!onPage(["home"]) || !Settings.get("forceLatest")) return;

	  // The previous page may still be shown. The tabs of other pages (e.g. of the notifications)
	  // are links, those of the home page are not.
	  _stopLatestTweets = new AbortController();
	  waitForElements("[data-testid=primaryColumn] > :first-child > :first-child nav [role=presentation]:nth-child(2) > [role=tab]:not([href])", tab => {
	    var _stopLatestTweets3;
	    // no longer needed, or it would take the user back after choosing another tab
	    (_stopLatestTweets3 = _stopLatestTweets) === null || _stopLatestTweets3 === void 0 || _stopLatestTweets3.abort();
	    if (tab.getAttribute("aria-selected") == "false") tab.click();
	  }, {
	    signal: _stopLatestTweets.signal
	  });
	}

	/**
	 * Actions to execute when a new tweet is added to the DOM.
	 */
	function watchForTweets() {
	  // these check their settings themselves, so that changes work without a reload
	  expandTweetTcoShortlinks();
	  hideMoreTweets();
	  markPromotedTrends();
	  markRelevantPeople();
	}

	/**
	 * Expands t.co shortlinks in a tweet element.
	 * @option expandTcoShortlinks
	 */
	function expandTweetTcoShortlinks() {
	  const selector = "\n        article[data-testid=tweet] a[href^=\"http://t.co\"],\n        article[data-testid=tweet] a[href^=\"https://t.co\"]";
	  waitForElements(selector, expandTweetTcoShortlink, {
	    waitOnce: false
	  });
	}

	/**
	 * Expands a t.co shortlink in a tweet element.
	 * @param anchor the t.co shortlink DOM element
	 */
	function expandTweetTcoShortlink(anchor) {
	  var _tweet$entities$urls, _tweet$note_tweet;
	  if (!Settings.get("expandTcoShortlinks")) return;
	  const tweetArticle = anchor.closest("article[data-testid=tweet]");
	  const tweet = getTweetData(tweetArticle);
	  if (!tweet) return;

	  // long tweets may have their links in note_tweet only
	  const urls = ((_tweet$entities$urls = tweet.entities.urls) !== null && _tweet$entities$urls !== void 0 ? _tweet$entities$urls : []).concat(((_tweet$note_tweet = tweet.note_tweet) === null || _tweet$note_tweet === void 0 || (_tweet$note_tweet = _tweet$note_tweet.entity_set) === null || _tweet$note_tweet === void 0 ? void 0 : _tweet$note_tweet.urls) || []);
	  expandTcoShortlink(anchor, urls);
	}

	/**
	 * Marks the trends that are ads, and the big ad of the explore page. They are hidden by css.
	 *
	 * The icon next to "Promoted" is not enough: x.com leaves it out when the user blocked the
	 * advertiser, but still shows the ad. The data of the timeline entry tells it in any case.
	 * The trends are marked even when the option is off, so that toggling it has an effect right away.
	 * @option hideAds
	 */
	function markPromotedTrends() {
	  // not with waitForElements: it hands every element to one caller only, and the
	  // sidebar needs the trends, too
	  const mark = () => {
	    document.querySelectorAll("[data-testid=trend], [data-testid=eventHero]").forEach(trend => {
	      const ad = isPromotedTrend$1(trend);
	      if (trend.hasAttribute("data-gt2-ad") != ad) trend.toggleAttribute("data-gt2-ad", ad);
	    });
	  };
	  new MutationObserver(mark).observe(document.documentElement, {
	    childList: true,
	    subtree: true
	  });
	  mark();
	}

	/**
	 * Checks whether a trend is an ad, by the data of its timeline entry.
	 * @param trend the element of the trend
	 */
	function isPromotedTrend$1(trend) {
	  var _fiber, _entry$itemMetadata, _entry$content, _entry$content2;
	  let fiber = getFiber(trend);
	  // the entry is about 10 levels above
	  for (let i = 0; fiber && i < 20 && !((_fiber$memoizedProps = fiber.memoizedProps) !== null && _fiber$memoizedProps !== void 0 && _fiber$memoizedProps.entry); i++) {
	    var _fiber$memoizedProps;
	    fiber = fiber.return;
	  }
	  const entry = (_fiber = fiber) === null || _fiber === void 0 || (_fiber = _fiber.memoizedProps) === null || _fiber === void 0 ? void 0 : _fiber.entry;
	  const info = entry === null || entry === void 0 || (_entry$itemMetadata = entry.itemMetadata) === null || _entry$itemMetadata === void 0 ? void 0 : _entry$itemMetadata.clientEventInfo;
	  return !!(entry !== null && entry !== void 0 && (_entry$content = entry.content) !== null && _entry$content !== void 0 && _entry$content.promoted_metadata || entry !== null && entry !== void 0 && (_entry$content2 = entry.content) !== null && _entry$content2 !== void 0 && _entry$content2.promotedMetadata) || [info === null || info === void 0 ? void 0 : info.component, info === null || info === void 0 ? void 0 : info.element].some(e => !!(e !== null && e !== void 0 && e.startsWith("promoted")));
	}

	/**
	 * Removes the tweets of the "More tweets" section below a tweet.
	 * @option hideMoreTweets
	 */
	function hideMoreTweets() {
	  waitForElements("[data-testid=cellInnerDiv]", cell => {
	    var _entry$itemMetadata2;
	    if (!Settings.get("hideMoreTweets")) return;
	    const entry = getReactPropByName(cell, "entry", true);
	    if (!entry) return;
	    if ((entry === null || entry === void 0 || (_entry$itemMetadata2 = entry.itemMetadata) === null || _entry$itemMetadata2 === void 0 || (_entry$itemMetadata2 = _entry$itemMetadata2.clientEventInfo) === null || _entry$itemMetadata2 === void 0 || (_entry$itemMetadata2 = _entry$itemMetadata2.details) === null || _entry$itemMetadata2 === void 0 || (_entry$itemMetadata2 = _entry$itemMetadata2.conversationDetails) === null || _entry$itemMetadata2 === void 0 ? void 0 : _entry$itemMetadata2.conversationSection) == "RelatedTweet") {
	      _logger$f.debug("Removed tweet from \"More tweets\" section: ", entry.entryId);
	      cell.remove();
	    }
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Marks the "Relevant people" between the tweets of a news story, which are hidden by css.
	 *
	 * The heading, every user and the divider are separate cells. Only the key of a cell, the id of
	 * its timeline entry, tells what it belongs to.
	 * The cells are marked even when the option is off, so that toggling it has an effect right away.
	 * @option hideRelevantPeople
	 */
	function markRelevantPeople() {
	  const mark = () => {
	    if (!onPage({
	      i: ["trending"]
	    })) return;
	    document.querySelectorAll("[data-testid=primaryColumn] [data-testid=cellInnerDiv]").forEach(cell => {
	      var _getCellKey$includes, _getCellKey;
	      const isRelevantPeople = (_getCellKey$includes = (_getCellKey = getCellKey(cell)) === null || _getCellKey === void 0 ? void 0 : _getCellKey.includes("trends-accounts-")) !== null && _getCellKey$includes !== void 0 ? _getCellKey$includes : false;
	      if (cell.hasAttribute("data-gt2-relevant-people") != isRelevantPeople) cell.toggleAttribute("data-gt2-relevant-people", isRelevantPeople);
	    });
	  };
	  new MutationObserver(mark).observe(document.documentElement, {
	    childList: true,
	    subtree: true
	  });
	  mark();
	}

	/**
	 * Gets the key of a timeline cell, which contains the id of the timeline entry.
	 * @param cell the cell ([data-testid=cellInnerDiv])
	 */
	function getCellKey(cell) {
	  let fiber = getFiber(cell);
	  for (let i = 0; fiber && i < 14; i++, fiber = fiber.return) {
	    if (typeof fiber.key == "string") return fiber.key;
	  }
	  return null;
	}

	const _logger$e = new Logger("chat");

	// the chat (DM) app renders into a shadow root, so the page stylesheet does not reach it.
	// it sizes itself with the viewport height, which does not leave room for the navbar,
	// so its heights are made relative to the (already shortened) host instead.
	const SHADOW_CSS = "\n.h-dvh, .h-screen, .h-svh { height: 100% !important; }\n.min-h-dvh, .min-h-screen, .min-h-svh { min-height: 100% !important; }\n.max-h-dvh, .max-h-screen, .max-h-svh { max-height: 100% !important; }\n[class*=\"h-[calc(100dvh\"] { height: calc(100% - var(--dm-bottom-inset, 0px)) !important; }\n@media (min-width: 768px) {\n    .md\\:h-dvh, .md\\:h-screen { height: 100% !important; }\n}";

	/**
	 * Adds the height fixes to the shadow root of the chat app.
	 * @param host the element holding the shadow root
	 * @returns false if the shadow root does not exist (yet)
	 */
	function addChatAppStyle(host) {
	  const root = host.shadowRoot;
	  if (!root) return false;
	  if (root.querySelector("style.gt2-shadow-style")) return true;
	  const style = document.createElement("style");
	  style.className = "gt2-shadow-style";
	  style.textContent = SHADOW_CSS;
	  root.append(style);
	  _logger$e.debug("added style to the chat app");
	  return true;
	}

	const _logger$d = new Logger("location");

	/**
	 * Entry function for all location adjustments.
	 */
	function initializeLocation() {
	  onLocationChange("init");
	  watchTitle();
	  watchFavicon();
	}

	/**
	 * Sets the type of the page.
	 * @param type type of the page
	 */
	function setPageType(type) {
	  if (document.body.dataset.pageType != type) {
	    document.body.dataset.pageType = type;
	    _logger$d.debug("page type set to: ".concat(type));
	  }
	}

	/**
	 * Resets the page type.
	 */
	function resetPageType() {
	  delete document.body.dataset.pageType;
	  _logger$d.debug("reset page type");
	}

	/**
	 * Sets the current page as an error page.
	 */
	function setErrorPage() {
	  document.body.dataset.pageError = "true";
	  _logger$d.debug("on error page");
	}

	/**
	 * Watches the page title for changes and modifies it if necessary.
	 */
	function watchTitle() {
	  watchForElementChanges("head title", title => {
	    if (title.textContent != title.getAttribute("content")) {
	      for (let adj of TITLE_ADJUSTMENTS) {
	        if (location.pathname == adj.location) changeTitle(adj.title);
	      }
	    }
	  }, {
	    mutationObserverOptions: {
	      attributes: false
	    }
	  });
	}

	/**
	 * Replaces the favicon with the twitter bird.
	 * @option birdIcon
	 */
	function watchFavicon() {
	  const selector = "head [rel=\"shortcut icon\"]:not(.gt2-favicon)";
	  const update = favicon => {
	    var _document$querySelect2;
	    if (!Settings.get("birdIcon")) {
	      var _document$querySelect;
	      (_document$querySelect = document.querySelector(".gt2-favicon")) === null || _document$querySelect === void 0 || _document$querySelect.remove();
	      return;
	    }
	    const href = favicon.getAttribute("href").replace(".3", ".2");
	    _logger$d.debug("resetting favicon to twitter bird:", href);
	    (_document$querySelect2 = document.querySelector(".gt2-favicon")) === null || _document$querySelect2 === void 0 || _document$querySelect2.remove();
	    favicon.insertAdjacentHTML("beforebegin", /*html*/"<link rel=\"shortcut icon\" class=\"gt2-favicon\" href=\"".concat(href, "\">"));
	  };
	  watchForElementChanges(selector, update);
	  Settings.onChange(key => {
	    const favicon = document.querySelector(selector);
	    if (key == "birdIcon" && favicon) update(favicon);
	  });
	}

	/**
	 * Changes the current page title.
	 * @param newTitle the new title of the page
	 */
	function changeTitle(newTitle) {
	  let title = document.querySelector("title");
	  if (!title) {
	    _logger$d.error("title element not found.");
	    return;
	  }
	  let newContent = title.textContent.replace(/(\(.*\) )?.*/, "$1".concat(newTitle, " / Twitter"));
	  if (title.textContent != newContent) {
	    title.setAttribute("content-old", title.textContent);
	    title.textContent = newContent;
	    title.setAttribute("content", newContent);
	    _logger$d.debug("title changed to \"".concat(newContent, "\""));
	  }
	}

	/**
	 * Resets the page title to the last one.
	 */
	function resetTitle() {
	  let title = document.querySelector("title");
	  if (!title) {
	    _logger$d.error("title element not found.");
	    return;
	  }
	  let oldContent = title.getAttribute("content-old");
	  if (oldContent) {
	    title.setAttribute("content", oldContent);
	    title.removeAttribute("content-old");
	    title.textContent = oldContent;
	    _logger$d.debug("reset title to: ", oldContent);
	  }
	}

	/**
	 * Changes to apply to the page whenever a location change happens.
	 * Gets called by push/pop/replace event listeners.
	 * @param type type of the change event
	 */
	function onLocationChange(type) {
	  _logger$d.info("location change: [".concat(type, "] ").concat(location.pathname));

	  // @option hideAds
	  if (closePaywallOnLoad()) return;
	  document.body.dataset.pagePathname = location.pathname.slice(1);

	  // not logged in
	  if (!isLoggedIn()) {
	    document.body.classList.add("gt2-not-logged-in");
	  }

	  // error
	  delete document.body.dataset.pageError;
	  waitForElements("main > div > div > div [data-testid=error-detail]", e => {
	    if (!onPage({
	      settings: ["gt2"]
	    })) {
	      setErrorPage();
	    }
	  }, {
	    waitOnce: false
	  });

	  // tweet
	  if (onPage({
	    "*": ["status"],
	    i: {
	      web: ["status"]
	    }
	  }) && !onPage({
	    "*": {
	      "status": {
	        "*": {
	          "retweets": ["with_comments"]
	        }
	      }
	    },
	    i: {
	      web: {
	        "status": {
	          "*": {
	            "retweets": ["with_comments"]
	          }
	        }
	      }
	    }
	  })) {
	    setPageType("tweet");
	    addSourceLabel();
	    labelMoreTweetsElement();
	    scrollTweetUp(75);
	  }

	  // home
	  else if (onPage(["home"])) {
	    setPageType("home");
	  }

	  // search/explore
	  else if (onPage(["search", "explore"])) {
	    setPageType("search");

	    // remove navbar search
	    removeSearch();
	  }

	  // settings
	  else if (onPage(["settings"]) && !onModal()) {
	    setPageType("settings");
	    addSettingsMenuEntry();
	    if (onPage({
	      settings: ["gt2"]
	    })) {
	      changeTitle("GoodTwitter2");
	      addSettings();
	    } else {
	      resetTitle();
	      hideSettings();
	    }
	  }

	  // messages
	  else if (onPage(["messages"]) || onPage({
	    i: ["chat"]
	  })) {
	    setPageType("messages");

	    // the new chat app (/i/chat) lives in a shadow root
	    waitForElements("[data-testid=xchatEmbedRoute]", host => {
	      let tries = 0;
	      const add = () => {
	        if (!addChatAppStyle(host) && ++tries < 20) setTimeout(add, 250);
	      };
	      add();
	    });
	  }

	  // 404
	  else if (onPage(["404"])) {
	    setErrorPage();
	  } else if (onModal()) {
	    _logger$d.debug("on modal");
	  }

	  // unhandled / not important
	  else if (onPage(["hashtag", "i", "places", "notifications"]) || onPage({
	    "*": ["communities", "followers", "followers_you_follow", "following", "lists", "moments", "status", "topics"]
	  })) {
	    _logger$d.warn("on unhandled page");
	    resetPageType();
	  }

	  // profile page
	  else if (!onModal() || onPage({
	    intent: ["user"]
	  })) {
	    setPageType("profile");
	  }

	  // unhandled modals
	  else {
	    _logger$d.warn("on unhandled modal");
	    // resetPageType()
	  }
	  enableLatestTweets();
	  openMediaTabOfProfile(["traverse", "pop"].includes(type));
	  updateLegacyProfileLayout();
	}

	/**
	 * Overrides various functions to change the behavior of the site.
	 */
	function overrideFunctions() {
	  // remove whitespace when inserting HTML
	  const Element_insertAdjacentHTML = Element.prototype.insertAdjacentHTML;
	  Element.prototype.insertAdjacentHTML = function (position, text) {
	    Element_insertAdjacentHTML.call(this, position, text.trim());
	  };

	  // remove "t" search parameter (probably used for tracking?)
	  // https://twitter.com/Outrojules/status/1543220843995619328?s=20&t=fCFEatQ_iAtlyiHQCWCxoQ
	  const Range_selectNodeContents = Range.prototype.selectNodeContents;
	  Range.prototype.selectNodeContents = function (node) {
	    node.textContent = node.textContent.replace(/&t=.*$/, "");
	    Range_selectNodeContents.call(this, node);
	  };

	  // location change: push / replace / back and forward
	  // Tampermonkey may run this script in an isolated world (e.g. on the first
	  // load after an update), where overriding History here would not see the
	  // page's own navigations. The Navigation API sees them from any world.
	  const navigation = window.navigation;
	  if (navigation) {
	    navigation.addEventListener("currententrychange", event => {
	      var _event$navigationType;
	      onLocationChange((_event$navigationType = event.navigationType) !== null && _event$navigationType !== void 0 ? _event$navigationType : "navigate");
	    });
	  } else {
	    const History_push = History.prototype.pushState;
	    History.prototype.pushState = function () {
	      History_push.apply(this, arguments);
	      onLocationChange("push");
	    };
	    const History_replace = History.prototype.replaceState;
	    History.prototype.replaceState = function () {
	      History_replace.apply(this, arguments);
	      onLocationChange("replace");
	    };
	    window.addEventListener("popstate", () => onLocationChange("pop"));
	  }

	  // adjust scrollBy with GLOBAL_TOP_OFFSET
	  GM_addElement("script", {
	    textContent: /*javascript*/"\n            const window_scrollBy = window.scrollBy\n            window.scrollBy = function() {\n                if (arguments.length == 2) {\n                    const x = arguments[0]\n                    const y = arguments[1] - ".concat(GLOBAL_TOP_OFFSET, "\n                    window_scrollBy.apply(this, [x, y])\n                } else {\n                    const options = arguments[0]\n                    options.top -= ").concat(GLOBAL_TOP_OFFSET, "\n                    window_scrollBy.apply(this, [options])\n                }\n            }")
	  });
	}

	Number.prototype.humanize = function () {
	  let t = this.toString().split("");
	  let out = "";
	  let c = 1;
	  for (let i = t.length - 1; i >= 0; i--) {
	    out = "".concat(t[i]).concat(out);
	    if (c++ % 3 == 0 && i - 1 >= 0) {
	      out = ",".concat(out);
	    }
	  }
	  return out;
	};
	Number.prototype.humanizeShort = function () {
	  let t = this.toString();
	  if (this >= 1000000) {
	    t = t.slice(0, -5);
	    return "".concat(t.slice(0, -1)).concat(t.slice(-1) != 0 ? ".".concat(t.slice(-1)) : "", "M");
	  } else if (this >= 10000) {
	    t = t.slice(0, -2);
	    return "".concat(t.slice(0, -1)).concat(t.slice(-1) != 0 ? ".".concat(t.slice(-1)) : "", "K");
	  } else return this.humanize();
	};

	var es_array_sort = {};

	var deletePropertyOrThrow;
	var hasRequiredDeletePropertyOrThrow;

	function requireDeletePropertyOrThrow () {
		if (hasRequiredDeletePropertyOrThrow) return deletePropertyOrThrow;
		hasRequiredDeletePropertyOrThrow = 1;
		var tryToString = requireTryToString();

		var $TypeError = TypeError;

		deletePropertyOrThrow = function (O, P) {
		  if (!delete O[P]) throw new $TypeError('Cannot delete property ' + tryToString(P) + ' of ' + tryToString(O));
		};
		return deletePropertyOrThrow;
	}

	var environmentFfVersion;
	var hasRequiredEnvironmentFfVersion;

	function requireEnvironmentFfVersion () {
		if (hasRequiredEnvironmentFfVersion) return environmentFfVersion;
		hasRequiredEnvironmentFfVersion = 1;
		var userAgent = requireEnvironmentUserAgent();

		var firefox = userAgent.match(/firefox\/(\d+)/i);

		environmentFfVersion = !!firefox && +firefox[1];
		return environmentFfVersion;
	}

	var environmentIsIeOrEdge;
	var hasRequiredEnvironmentIsIeOrEdge;

	function requireEnvironmentIsIeOrEdge () {
		if (hasRequiredEnvironmentIsIeOrEdge) return environmentIsIeOrEdge;
		hasRequiredEnvironmentIsIeOrEdge = 1;
		var UA = requireEnvironmentUserAgent();

		environmentIsIeOrEdge = /MSIE|Trident/.test(UA);
		return environmentIsIeOrEdge;
	}

	var environmentWebkitVersion;
	var hasRequiredEnvironmentWebkitVersion;

	function requireEnvironmentWebkitVersion () {
		if (hasRequiredEnvironmentWebkitVersion) return environmentWebkitVersion;
		hasRequiredEnvironmentWebkitVersion = 1;
		var userAgent = requireEnvironmentUserAgent();

		var webkit = userAgent.match(/AppleWebKit\/(\d+)\./);

		environmentWebkitVersion = !!webkit && +webkit[1];
		return environmentWebkitVersion;
	}

	var hasRequiredEs_array_sort;

	function requireEs_array_sort () {
		if (hasRequiredEs_array_sort) return es_array_sort;
		hasRequiredEs_array_sort = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThis();
		var aCallable = requireACallable();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var deletePropertyOrThrow = requireDeletePropertyOrThrow();
		var toString = requireToString();
		var fails = requireFails();
		var internalSort = requireArraySort();
		var arrayMethodIsStrict = requireArrayMethodIsStrict();
		var FF = requireEnvironmentFfVersion();
		var IE_OR_EDGE = requireEnvironmentIsIeOrEdge();
		var V8 = requireEnvironmentV8Version();
		var WEBKIT = requireEnvironmentWebkitVersion();

		var test = [];
		var nativeSort = uncurryThis(test.sort);
		var push = uncurryThis(test.push);

		// IE8-
		var FAILS_ON_UNDEFINED = fails(function () {
		  test.sort(undefined);
		});
		// V8 bug
		var FAILS_ON_NULL = fails(function () {
		  test.sort(null);
		});
		// Old WebKit
		var STRICT_METHOD = arrayMethodIsStrict('sort');

		var STABLE_SORT = !fails(function () {
		  // feature detection can be too slow, so check engines versions
		  if (V8) return V8 < 70;
		  if (FF && FF > 3) return;
		  if (IE_OR_EDGE) return true;
		  if (WEBKIT) return WEBKIT < 603;

		  var result = '';
		  var code, chr, value, index;

		  // generate an array with more 512 elements (Chakra and old V8 fails only in this case)
		  for (code = 65; code < 76; code++) {
		    chr = String.fromCharCode(code);

		    switch (code) {
		      case 66: case 69: case 70: case 72: value = 3; break;
		      case 68: case 71: value = 4; break;
		      default: value = 2;
		    }

		    for (index = 0; index < 47; index++) {
		      test.push({ k: chr + index, v: value });
		    }
		  }

		  test.sort(function (a, b) { return b.v - a.v; });

		  for (index = 0; index < test.length; index++) {
		    chr = test[index].k.charAt(0);
		    if (result.charAt(result.length - 1) !== chr) result += chr;
		  }

		  return result !== 'DGBEFHACIJK';
		});

		var FORCED = FAILS_ON_UNDEFINED || !FAILS_ON_NULL || !STRICT_METHOD || !STABLE_SORT;

		var getSortCompare = function (comparefn) {
		  return function (x, y) {
		    if (y === undefined) return -1;
		    if (x === undefined) return 1;
		    if (comparefn !== undefined) return +comparefn(x, y) || 0;
		    return toString(x) > toString(y) ? 1 : -1;
		  };
		};

		// `Array.prototype.sort` method
		// https://tc39.es/ecma262/#sec-array.prototype.sort
		$({ target: 'Array', proto: true, forced: FORCED }, {
		  sort: function sort(comparefn) {
		    if (comparefn !== undefined) aCallable(comparefn);

		    var array = toObject(this);

		    if (STABLE_SORT) return comparefn === undefined ? nativeSort(array) : nativeSort(array, comparefn);

		    var items = [];
		    var arrayLength = lengthOfArrayLike(array);
		    var itemsLength, index;

		    for (index = 0; index < arrayLength; index++) {
		      if (index in array) push(items, array[index]);
		    }

		    internalSort(items, getSortCompare(comparefn));

		    itemsLength = lengthOfArrayLike(items);
		    index = 0;

		    while (index < itemsLength) array[index] = items[index++];
		    while (index < arrayLength) deletePropertyOrThrow(array, index++);

		    return array;
		  }
		});
		return es_array_sort;
	}

	requireEs_array_sort();

	String.prototype.camelCaseToSeparatedCase = function (separator) {
	  let arr = this.toString().split("");
	  return arr.map((e, i) => {
	    let addDash = i > 0 && (!isNaN(e) && isNaN(arr[i - 1]) || isNaN(e) && !isNaN(arr[i - 1]) || isNaN(e) && e == e.toUpperCase());
	    return "".concat(addDash ? separator : "").concat(e.toLowerCase());
	  }).join("");
	};
	String.prototype.camelCaseToSnakeCase = function () {
	  return this.camelCaseToSeparatedCase("_");
	};
	String.prototype.camelCaseToKebabCase = function () {
	  return this.camelCaseToSeparatedCase("-");
	};
	String.prototype.replaceAt = function (index, length, text) {
	  return "".concat(this.toString().slice(0, index)).concat(text).concat(this.toString().slice(index + length));
	};
	String.prototype.insertAt = function (index, text) {
	  return this.toString().replaceAt(index, 0, text);
	};
	String.prototype.populateWithEntities = function (entities) {
	  let text = this.toString();
	  let out = text;
	  let toReplace = [];

	  // urls
	  if (entities.urls) {
	    for (let url of entities.urls) {
	      toReplace.push({
	        [url.indices[0]]: "<a href=\"",
	        [url.indices[1]]: "\" target=\"_blank\">".concat(url.display_url, "</a> ")
	      });
	    }
	  }

	  // users
	  if (entities.user_mentions) {
	    for (let user of entities.user_mentions) {
	      let x = text.slice(user.indices[0], user.indices[0] + 1) == "@" ? 0 : 1;
	      toReplace.push({
	        [user.indices[0] + x]: "<a href=\"/".concat(user.screen_name, "\">"),
	        [user.indices[1] + x]: "</a> "
	      });
	    }
	  }

	  // hashtags
	  if (entities.hashtags) {
	    for (let hashtag of entities.hashtags) {
	      let x = text.slice(hashtag.indices[0], hashtag.indices[0] + 1) == "#" ? 0 : 1;
	      toReplace.push({
	        [hashtag.indices[0] + x]: "<a href=\"/hashtag/".concat(hashtag.text, "\">"),
	        [hashtag.indices[1] + x]: "</a> "
	      });
	    }
	  }

	  // change indices if emoji(s) appear before the entity
	  // reason: multiple > 0xFFFF codepoint emojis are counted wrong: all but the first emoji have their length reduced by 1.
	  // also, if any emoji > 0xFFFF precedes a url, the indices of the url are misaligned by -1.
	  if (!REGEX.EMOJI) {
	    globalLogger.error("error with emoji-regex.txt.");
	  } else {
	    let match;
	    let counter = 0;
	    while ((match = REGEX.EMOJI.exec(text)) != null) {
	      let e = match[1];
	      if (e.codePointAt(0) < 0xFFFF) continue;
	      counter++;
	      for (let i in toReplace) {
	        let tmp = Object.entries(toReplace[i]);
	        // skip if not url and first element
	        if (tmp[0][1] != "<a href=\"" && counter == 1) continue;
	        if (parseInt(tmp[0][0]) >= match.index) {
	          toReplace[i] = {
	            [parseInt(tmp[0][0]) + 1]: tmp[0][1],
	            [parseInt(tmp[1][0]) + 1]: tmp[1][1]
	          };
	        }
	      }
	    }
	  }

	  // sort array
	  toReplace = toReplace.sort((a, b) => parseInt(Object.keys(a)[0]) - parseInt(Object.keys(b)[0]));

	  // replace values
	  let offset = 0;
	  for (let e of toReplace) {
	    for (let [index, value] of Object.entries(e)) {
	      out = out.insertAt(parseInt(index) + offset, value);
	      offset += value.length;
	    }
	  }
	  if (Settings.get("expandTcoShortlinks")) {
	    let re = /href="(https:\/\/t\.co\/[^"]+)"/;
	    let match;
	    while ((match = re.exec(out)) != null) {
	      out = out.replace(new RegExp("href=\"".concat(match[1], "\"")), "href=\"".concat(entities.urls.find(e => e.url == match[1]).expanded_url, "\""));
	    }
	  }
	  return out;
	};
	String.prototype.replaceEmojis = function () {
	  if (!REGEX.EMOJI) {
	    globalLogger.error("error with emoji-regex.txt.");
	    return this;
	  }
	  let text = this.toString().replace(/([#\*0-9])[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]\u20E3/g, "$1\u20E3").replace(/([#\*0-9])\uFE0F/g, "$1");
	  let out = text;
	  let match;
	  let offset = 0;
	  while ((match = REGEX.EMOJI.exec(text)) != null) {
	    let e = match[1];
	    // get unicode of emoji
	    let uni = [];
	    for (let i = 0; i < e.length; i++) {
	      uni.push(e.codePointAt(i).toString(16));
	      if (e.codePointAt(i) > 0xFFFF) i++;
	    }

	    // remove fe0f from non joined emojis
	    if (uni.length > 1 && uni[1].match(/^FE0F$/i)) uni.pop();

	    // replace with image
	    // https://abs-0.twimg.com/emoji/v2/svg/1f647.svg
	    // https://abs-0.twimg.com/emoji/v2/svg/1f647-200d-2640-fe0f.svg
	    let img = "<img src=\"https://abs-0.twimg.com/emoji/v2/svg/".concat(uni.join("-"), ".svg\" alt=\"").concat(e, "\" class=\"gt2-emoji\" />");
	    out = out.replaceAt(match.index + offset, e.length, img);
	    offset += img.length - e.length;
	  }
	  return out;
	};

	var CloseSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z\"/>\n    </g>\n</svg>\n";

	var MoreHoriz = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M3 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm9 2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm7 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z\"/>\n    </g>\n</svg>\n";

	var MoonSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M 13.277344 24 C 16.976562 24 20.355469 22.316406 22.597656 19.554688 C 22.929688 19.148438 22.566406 18.550781 22.054688 18.648438 C 16.234375 19.757812 10.886719 15.292969 10.886719 9.417969 C 10.886719 6.03125 12.699219 2.917969 15.644531 1.242188 C 16.097656 0.984375 15.984375 0.296875 15.46875 0.199219 C 14.746094 0.0664062 14.011719 0 13.277344 0 C 6.652344 0 1.277344 5.367188 1.277344 12 C 1.277344 18.625 6.644531 24 13.277344 24 Z M 13.277344 24 \"/>\n    </g>\n</svg>\n";

	const _logger$c = new Logger("component/sidebar");

	/**
	 * Initializes the sidebars by adding them and watching the elements for changes.
	 */
	function initializeSidebar() {
	  _logger$c.debug("initializing sidebar");
	  addLeftSidebar();
	  addRightSidebar();
	  addSidebarElements();
	  handleTrends();
	  handleListenLiveInSpaces();
	  handleGetVerified();

	  // @option hideFollowSuggestions
	  // the sidebar is rendered again after leaving the settings, so changes work without a reload
	  const hidesSuggestions = type => Settings.get("hideFollowSuggestions") && (Settings.get("hideFollowSuggestionsSidebarSel") & type) == type;

	  // user suggestions (Who to follow, You might like)
	  waitForElements("div[data-testid=sidebarColumn] aside [data-testid=UserCell]", e => {
	    const box = e.closest("aside");
	    // the "Relevant people" box has no such link (@option hideRelevantPeople)
	    if (hidesSuggestions(1) && box !== null && box !== void 0 && box.querySelector("a[href^=\"/i/connect_people\"]")) box.parentElement.remove();
	  }, {
	    waitOnce: false
	  });

	  // topic suggestions
	  waitForElements("div[data-testid=sidebarColumn] section [href^=\"/i/topics/\"]", e => {
	    var _e$closest;
	    if (hidesSuggestions(2)) (_e$closest = e.closest("section")) === null || _e$closest === void 0 || _e$closest.parentElement.parentElement.remove();
	  }, {
	    waitOnce: false
	  });
	  Settings.onChange(key => {
	    if (key == "updateNotifications") {
	      var _document$querySelect, _document$querySelect2;
	      (_document$querySelect = document.querySelector(".gt2-update-notice")) === null || _document$querySelect === void 0 || _document$querySelect.remove();
	      (_document$querySelect2 = document.querySelector(".gt2-dashboard-profile")) === null || _document$querySelect2 === void 0 || _document$querySelect2.insertAdjacentHTML("beforebegin", getUpdateNoticeHtml$1());
	    }
	  });
	  waitForElements(".gt2-sidebar-notice-close > *", e => e.addEventListener("click", event => {
	    let container = event.target.closest(".gt2-sidebar-notice");
	    console.log(container.dataset.noticeId);
	    dismissSidebarNotice(container.dataset.noticeId);
	    container.remove();
	  }), {
	    waitOnce: false
	  });
	  waitForElements(".gt2-toggle-acc-switcher-dropdown", button => {
	    const original = document.querySelector("[data-testid=SideNav_AccountSwitcher_Button]");
	    addClickHandlerToMockElement(button, original, () => {
	      const position = button.getBoundingClientRect();
	      const style = /*html*/"\n                <style>\n                    [data-testid=hoverCardParent] {\n                        left: ".concat(Math.round(position.left) - 274, "px !important;\n                        top: ").concat(Math.round(position.top) + 35, "px !important;\n                    }\n                    [data-testid=HoverCard] > svg {\n                        display: none;\n                    }\n                </style>");
	      waitForElements("#layers [data-testid=hoverCardParent]", card => {
	        card.insertAdjacentHTML("beforebegin", style);
	      });
	    });
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Adds the left sidebar to the DOM.
	 */
	function addLeftSidebar() {
	  waitForElements("main > div > div > div", mainView => {
	    if (document.querySelector(".gt2-left-sidebar")) return;
	    mainView.insertAdjacentHTML("afterbegin", /*html*/"\n            <div class=\"gt2-left-sidebar-container\">\n                <div class=\"gt2-left-sidebar\"></div>\n            </div>");
	    _logger$c.debug("added left sidebar");
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Adds the right helper sidebar to the DOM
	 */
	function addRightSidebar() {
	  waitForElements("div[data-testid=sidebarColumn] > div > div:nth-child(2) > div > div > div", container => {
	    if (document.querySelector(".gt2-right-sidebar") || container.matches("[role=progressbar]")) return;
	    container.insertAdjacentHTML("afterbegin", /*html*/"<div class=\"gt2-right-sidebar\"></div>");
	    _logger$c.debug("added right sidebar");
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Adds the actual elements to the left sidebar.
	 *
	 * If the there isn't enough screen space available, they get added to the one on the right.
	 */
	function addSidebarElements() {
	  waitForElements(".gt2-left-sidebar, .gt2-right-sidebar", () => placeSidebarElements(), {
	    waitOnce: false
	  });
	}

	/**
	 * Puts the static elements (update notice, profile card ...) into the sidebar
	 * that fits the current window width, creating them if they don't exist.
	 *
	 * Called when a sidebar appears and when the window is resized: the side
	 * depends on the width at that time, and the elements may have been removed
	 * with the right sidebar (e.g. on the settings page).
	 */
	function placeSidebarElements() {
	  const side = isSet(getSidebarType(), ESidebar.Left) ? "left" : "right";
	  const sidebar = document.querySelector(".gt2-".concat(side, "-sidebar"));
	  if (!sidebar || sidebar.querySelector(".gt2-dashboard-profile")) return;

	  // the elements are still in the other sidebar
	  if (document.querySelector(".gt2-dashboard-profile")) {
	    moveSidebarElements(side);
	    return;
	  }
	  sidebar.replaceChildren();
	  sidebar.insertAdjacentHTML("afterbegin", /*html*/"\n        ".concat(getUpdateNoticeHtml$1(), "\n        ").concat(getDashboardProfileHtml(), "\n        ").concat(getLegacyProfileInfoHtml()));
	  _logger$c.debug("added static elements to the ".concat(side, " sidebar"));
	  addClickHandlersToDashboardProfile();
	}

	/**
	 * Gets the HTML of the current GT2 update notice.
	 * @returns the HTML of the current GT2 update notice
	 */
	function getUpdateNoticeHtml$1() {
	  let version = GM_info.script.version;
	  const key = "gt2-update-".concat(version);
	  // check if update notice needs to be shown
	  if (!Settings.get("updateNotifications") || isSidebarNoticeDismissed(key)) {
	    return "";
	  }
	  return /*html*/"\n        <div\n          class=\"gt2-sidebar-notice gt2-update-notice gt2-left-sidebar-element\"\n          data-notice-id=\"gt2-update-".concat(version, "\"\n        >\n            <div class=\"gt2-sidebar-notice-header\">\n                <span>GoodTwitter2</span>\n                <div class=\"gt2-sidebar-notice-close\">\n                    <div class=\"gt2-icon-hover-dummy\"></div>\n                    ").concat(CloseSvg, "\n                </div>\n            </div>\n            <div class=\"gt2-sidebar-notice-content\">\n                ").concat(CheckSvg, " ").concat(getLocalizedString("updatedInfo").replace("$version$", "v".concat(version)), "<br />\n                <a\n                    href=\"").concat(getChangelogUrl(version), "\"\n                    target=\"_blank\"\n                >\n                    ").concat(getLocalizedString("updatedInfoChangelog"), "\n                </a>\n            </div>\n        </div>");
	}

	/**
	 * Gets the HTML of the dashboard profile.
	 * @returns the HTML of the dashboard profile
	 */
	function getDashboardProfileHtml() {
	  let i = getCurrentUserInfo();
	  let href = isLoggedIn() ? "href" : "data-href";
	  return /*html*/"\n        <div class=\"gt2-dashboard-profile gt2-left-sidebar-element\">\n            <a ".concat(href, "=\"/").concat(i.screenName, "\" class=\"gt2-banner\" style=\"background-image: ").concat(i.bannerUrl ? "url(".concat(i.bannerUrl, "/600x200)") : "unset", ";\"></a>\n                <div>\n                    <a ").concat(href, "=\"/").concat(i.screenName, "\" class=\"gt2-avatar\">\n                        <img src=\"").concat(i.avatarUrl, "\" alt=\"\" />\n                    </a>\n                <div class=\"gt2-user\">\n                    <a ").concat(href, "=\"/").concat(i.screenName, "\" class=\"gt2-name\">").concat(i.name.replaceEmojis(), "</a>\n                    <a ").concat(href, "=\"/").concat(i.screenName, "\" class=\"gt2-screenname\">\n                        @<span >").concat(i.screenName, "</span>\n                    </a>\n                </div>\n                ").concat(isLoggedIn() ? "\n                    <div class=\"gt2-toggle-acc-switcher-dropdown\">\n                        <div class=\"gt2-icon-hover-dummy\"></div>\n                        ".concat(MoreHoriz, "\n                    </div>") : "\n                    <div class=\"gt2-toggle-lo-nightmode\">\n                        <div class=\"gt2-icon-hover-dummy\"></div>\n                        ".concat(MoonSvg, "\n                    </div>"), "\n                <div class=\"gt2-stats\">\n                    <ul>\n                        <li>\n                            <a ").concat(href, "=\"/").concat(i.screenName, "\">\n                                <span>").concat(getLocalizedString("statsTweets"), "</span>\n                                <span>").concat(i.stats.tweets.humanize(), "</span>\n                            </a>\n                        </li>\n                        <li>\n                            <a ").concat(href, "=\"/").concat(i.screenName, "/following\">\n                                <span>").concat(getLocalizedString("statsFollowing"), "</span>\n                                <span>").concat(i.stats.following.humanize(), "</span>\n                            </a>\n                        </li>\n                        <li>\n                            <a ").concat(href, "=\"/").concat(i.screenName, "/followers\">\n                                <span>").concat(getLocalizedString("statsFollowers"), "</span>\n                                <span>").concat(i.stats.followers.humanize(), "</span>\n                            </a>\n                        </li>\n                    </ul>\n                </div>\n            </div>\n        </div>");
	}

	/**
	 * Adds click handlers to the dshboard profile for soft links.
	 */
	function addClickHandlersToDashboardProfile() {
	  _logger$c.debug("adding click handlers to dashboard profile");
	  document.querySelectorAll(".gt2-dashboard-profile a").forEach(e => addLinkClickHandler(e));
	}

	/**
	 * Gets the HTML for the legacy profile layout sidebar component
	 * @returns the HTML of the legacy profile layout sidebar component
	 */
	function getLegacyProfileInfoHtml() {
	  const element = document.querySelector(".gt2-legacy-profile-info");
	  if (element) return element.outerHTML;
	  return /*html*/"\n        <div class=\"gt2-legacy-profile-info gt2-left-sidebar-element\">\n            <div class=\"gt2-legacy-profile-name\"></div>\n            <div class=\"gt2-legacy-profile-screen-name-wrap\">\n                <span class=\"gt2-legacy-profile-screen-name\"></span>\n                <span class=\"gt2-legacy-profile-follows-you\"></span>\n            </div>\n            <div class=\"gt2-legacy-profile-automated\"></div>\n            <div class=\"gt2-legacy-profile-description\"></div>\n            <div class=\"gt2-legacy-profile-items\"></div>\n            <div class=\"gt2-legacy-profile-followers-you-follow\"></div>\n        </div>";
	}

	/**
	 * Handles trends in the sidebar (hiding, moving, wrapping as links).
	 */
	function handleTrends() {
	  let trendsSelector = "section:not(.gt2-trends-handled) div[data-testid=trend]:not(.gt2-trend-wrapped),\n     section[aria-labelledby^=accessible-list]:not(.gt2-trends-handled) a[href=\"/explore/tabs/for-you\"] > div > span:not(.gt2-trend-wrapped)";
	  waitForElements(trendsSelector, trends => {
	    let trendSection = trends.closest("section");
	    let trendContainer = trendSection.parentElement;

	    // actions for the whole container
	    if (!trendSection.classList.contains("gt2-trends-handled") && trends.closest("div[data-testid=sidebarColumn]")) {
	      // hide trends
	      if (Settings.get("hideTrends")) {
	        trendContainer.remove();
	        _logger$c.debug("removed trends");
	        return;
	      }
	      trendSection.classList.add("gt2-trends-handled");
	      trendContainer.classList.add("gt2-sidebar-element-trends");

	      // move trends
	      if (Settings.get("leftTrends")) {
	        trendContainer.classList.add("gt2-left-sidebar-element");
	        if (isSet(getSidebarType(), ESidebar.Left)) {
	          let leftSidebarTrends = document.querySelector(".gt2-left-sidebar .gt2-sidebar-element-trends");

	          // replace existing trends
	          if (leftSidebarTrends) {
	            leftSidebarTrends.replaceWith(trendContainer);
	            _logger$c.debug("replaced existing trends in left sidebar");
	          }

	          // move trends
	          else {
	            var _document$querySelect3;
	            (_document$querySelect3 = document.querySelector(".gt2-left-sidebar")) === null || _document$querySelect3 === void 0 || _document$querySelect3.append(trendContainer);
	            _logger$c.debug("moved trends to left sidebar");
	          }
	        }
	      }
	    }

	    // wrap trends in anchors
	    // TODO handle non-hashtags, reprocess on update
	    let toWrap = trends.querySelector(":scope > div > div:nth-child(2) > span [dir]");
	    if (toWrap) {
	      trends.classList.add("gt2-trend-wrapped");
	      let text = toWrap.innerText;
	      let query = encodeURIComponent(text.replace(/%/g, "%25")).replace(/'/g, "%27").replace(/(^"|"$)/g, "");
	      toWrap.innerHTML = /*html*/"<a class=\"gt2-trend\" href=\"/search?q=".concat(text.includes("#") ? query : "%22".concat(query, "%22"), "\">").concat(text, "</a>");
	      addLinkClickHandler(toWrap.querySelector(".gt2-trend"));
	    }
	  }, {
	    waitOnce: false
	  });
	}

	/**
	 * Moves sidebar elements to the specified side(bar).
	 * @param targetSide where to move the sidebar elements to
	 */
	function moveSidebarElements(targetSide) {
	  // check if there are elements to move
	  if (targetSide == "left" ? !document.querySelector(".gt2-left-sidebar-element:not(.gt2-left-sidebar > *)") : !document.querySelector(".gt2-left-sidebar > *")) return;
	  let sidebar = document.querySelector(".gt2-".concat(targetSide, "-sidebar"));
	  if (!sidebar) {
	    _logger$c.error("".concat(targetSide, " sidebar not found while trying to move elements."));
	    return;
	  }
	  let elements = Array.from(document.querySelectorAll(".gt2-left-sidebar-element"));

	  // in the right sidebar, the trends stay a sibling of the other boxes of X,
	  // so they keep their place in X's order (see style/component/sidebar.scss)
	  if (targetSide == "right") {
	    const trends = elements.filter(e => e.classList.contains("gt2-sidebar-element-trends"));
	    elements = elements.filter(e => !trends.includes(e));
	    // at the end, so the element right after our container stays the one X put there
	    sidebar.parentElement.append(...trends);
	  }
	  sidebar.append(...elements);
	  _logger$c.debug("moved ".concat(elements.length, " elements to the ").concat(targetSide, " sidebar"));
	}
	function handleListenLiveInSpaces() {
	  const key = "listen-live-in-spaces";
	  waitForElements("[data-testid=placementTracking]", e => {
	    const propExists = reactPropExists(e, "socialProof");
	    if (!propExists || !e.querySelector("[data-testid=pill-contents-container]")) return;
	    handleSidebarNotice(e.parentElement, key);
	  }, {
	    waitOnce: false
	  });
	}
	function handleGetVerified() {
	  const key = "get-verified";
	  waitForElements("[data-testid=sidebarColumn] [href=\"/i/verified-choose\"]", e => {
	    var _e$closest2;
	    const container = e === null || e === void 0 || (_e$closest2 = e.closest("aside")) === null || _e$closest2 === void 0 ? void 0 : _e$closest2.parentElement;
	    if (!container) return;
	    handleSidebarNotice(container, key);
	  }, {
	    waitOnce: false
	  });
	}
	function handleSidebarNotice(container, key) {
	  container.classList.add("gt2-sidebar-element-".concat(key), "gt2-sidebar-notice");
	  container.dataset.noticeId = key;
	  if (isSidebarNoticeDismissed(key)) {
	    _logger$c.debug("removing sidebar notice with key \"".concat(key, "\""));
	    container.remove();
	    return;
	  }

	  // add close button
	  container.insertAdjacentHTML("beforeend", /*html*/"\n        <div class=\"gt2-sidebar-notice-close\">\n            <div class=\"gt2-icon-hover-dummy\"></div>\n            ".concat(CloseSvg, "\n        </div>"));
	}

	const _logger$b = new Logger("responsive");

	/**
	 * Adds an event handler for document scroll events.
	 */
	function addScrollHandler() {
	  function scrollHandler() {
	    let currentY = window.scrollY;

	    // prevent auto scroll to top on /search and /explore
	    if (previousY > 1500 && currentY == 0 && document.body.dataset.pageType == "search") {
	      window.scroll(0, previousY);
	      return;
	    }
	    if (previousY < currentY) document.body.classList.add("gt2-scrolled-down");else document.body.classList.remove("gt2-scrolled-down");
	    previousY = currentY;

	    // legacy profile banner parallax
	    if (document.body.dataset.pageType == "profile") {
	      const bannerHeight = GM_getValue(GM_KEYS.LEGACY_PROFILE_BANNER_HEIGHT);
	      if (currentY > bannerHeight) {
	        document.body.classList.add("gt2-scrolled-down-banner");
	      } else {
	        document.body.classList.remove("gt2-scrolled-down-banner");
	        document.querySelector(".gt2-legacy-profile-banner img").style.transform = "translate3d(0px, ".concat(currentY / bannerHeight * 42, "%, 0px)");
	      }
	    }
	  }
	  let previousY = window.scrollY;
	  _logger$b.debug("adding scroll event handler");
	  document.addEventListener("scroll", scrollHandler);
	}

	/**
	 * Adds an event handler to the window for resize events.
	 */
	function addResizeHandler() {
	  function resizeHandler() {
	    // set banner height
	    const bannerHeight = (window.innerWidth - getScrollbarWidth()) / 3 - 15;
	    GM_setValue(GM_KEYS.LEGACY_PROFILE_BANNER_HEIGHT, bannerHeight);

	    // sidebar
	    const type = getSidebarType();
	    if (isSet(type, ESidebar.Left)) moveSidebarElements("left");else if (isSet(type, ESidebar.Right)) moveSidebarElements("right");
	    // recreate the elements if they were removed with the right sidebar
	    placeSidebarElements();
	  }
	  _logger$b.debug("adding resize event handler");
	  window.addEventListener("resize", resizeHandler);
	  // the width of the sidebars decides which ones fit, or there is only one
	  Settings.onChange(key => {
	    if (key == "smallSidebars" || key == "leftSidebarOnly") resizeHandler();
	  });
	  resizeHandler();
	}

	/**
	 * Adds an event handler for visibility changes on the document
	 */
	function addVisibilityChangeHandler() {
	  document.addEventListener("visibilitychange", () => {
	    Settings.setAllInDom();
	  }, {
	    passive: true
	  });
	}

	const _logger$a = new Logger("new-ui", "location");

	/** `traversed` is set when the page was reached with the back / forward buttons. */

	const _listeners = [];
	const OVERLAY_PAGE_TYPES = ["compose", "settings"];
	let _lastPathname = null;

	/**
	 * Registers a callback that runs on every client side navigation (and once right away).
	 * @param listener the callback
	 */
	function onNewUiLocationChange(listener) {
	  _listeners.push(listener);
	  if (_lastPathname != null) listener(_lastPathname, false);
	}

	/**
	 * Watches for client side navigations.
	 *
	 * The userscript may run in an isolated world, where overriding `history.pushState`
	 * does not catch the page's own navigations. The Navigation API sees them from any world.
	 * Browsers without it fall back to checking the url every 500ms.
	 */
	function initializeNewUiLocation() {
	  const check = event => {
	    if (location.pathname == _lastPathname) return;
	    _lastPathname = location.pathname;
	    _logger$a.info("location change: ".concat(location.pathname, " (").concat(getPageType(location.pathname), ")"));
	    _listeners.forEach(l => l(location.pathname, (event === null || event === void 0 ? void 0 : event.navigationType) == "traverse"));
	  };

	  // the page type lives on <html>, which the app may render again
	  // dialogs such as compose or settings open over the previous page, so that page keeps its type
	  let pageType = null;
	  keepAlive(() => {
	    const type = getPageType(location.pathname);
	    if (!OVERLAY_PAGE_TYPES.includes(type) || pageType == null) pageType = type;
	    if (document.documentElement.dataset.gt2Page != pageType) document.documentElement.dataset.gt2Page = pageType;
	  });
	  const navigation = window.navigation;
	  if (navigation) {
	    navigation.addEventListener("currententrychange", check);
	  } else {
	    window.addEventListener("popstate", check);
	    setInterval(() => check(), 500);
	  }
	  keepAlive(() => check());
	  check();
	}

	/**
	 * Gets a rough page type from a pathname.
	 * @param pathname the pathname
	 * @returns the page type
	 */
	function getPageType(pathname) {
	  const parts = pathname.split("/").filter(p => p.length > 0);
	  if (parts.length == 0) return "root";
	  switch (parts[0]) {
	    case "home":
	      return "home";
	    case "explore":
	      return "explore";
	    case "search":
	      return "search";
	    case "notifications":
	      return "notifications";
	    case "messages":
	      return "messages";
	    case "settings":
	      return "settings";
	    case "compose":
	      return "compose";
	    case "i":
	      if (parts[1] == "chat") return "messages";
	      if (parts[1] == "bookmarks") return "bookmarks";
	      if (parts[1] == "lists") return "lists";
	      return "other";
	  }
	  if (parts[1] == "status") return "tweet";
	  if (parts.length == 1 || ["with_replies", "reposts", "media", "likes", "highlights", "articles"].includes(parts[1])) return "profile";
	  return "other";
	}

	var HomeSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M12 9c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4zm0 6c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2zm0-13.304L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM19 19.5c0 .276-.224.5-.5.5h-13c-.276 0-.5-.224-.5-.5V8.429l7-4.375 7 4.375V19.5z\"/>\n    </g>\n</svg>\n";

	var NotificationsSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M19.993 9.042C19.48 5.017 16.054 2 11.996 2s-7.49 3.021-7.999 7.051L2.866 18H7.1c.463 2.282 2.481 4 4.9 4s4.437-1.718 4.9-4h4.236l-1.143-8.958zM12 20c-1.306 0-2.417-.835-2.829-2h5.658c-.412 1.165-1.523 2-2.829 2zm-6.866-4l.847-6.698C6.364 6.272 8.941 4 11.996 4s5.627 2.268 6.013 5.295L18.864 16H5.134z\"/>\n    </g>\n</svg>\n";

	var ChatBubbleSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z\"/>\n    </g>\n</svg>\n";

	var SearchSvg = "<svg class=\"gt2-icon\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n    <g>\n        <path d=\"M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z\"/>\n    </g>\n</svg>\n";

	const _logger$9 = new Logger("new-ui", "navbar");

	/** The left navigation rail of the new web app. */
	const RAIL$1 = "[data-app-frame-nav]";
	/**
	 * Entry function for the navbar of the new web app.
	 */
	function initializeNewUiNavbar() {
	  const loggedIn = isLoggedIn();
	  const items = loggedIn ? [{
	    href: "/home",
	    icon: HomeSvg,
	    label: getLocalizedString("navHome")
	  }, {
	    href: "/notifications",
	    icon: NotificationsSvg,
	    label: getLocalizedString("navNotifications")
	  }, {
	    href: "/i/chat",
	    icon: ChatBubbleSvg,
	    label: getLocalizedString("navMessages")
	  }] : [{
	    href: "/explore",
	    icon: SearchSvg,
	    label: getLocalizedString("navExplore")
	  }];
	  const template = document.createElement("template");
	  template.innerHTML = /*html*/"\n            <nav class=\"gt2-nav\">\n                <div class=\"gt2-nav-left\">\n                    ".concat(items.map(i => /*html*/"\n                    <a class=\"gt2-nav-item\" href=\"".concat(i.href, "\" data-gt2-href=\"").concat(i.href, "\">\n                        ").concat(i.icon, "\n                        <span class=\"gt2-nav-label\">").concat(i.label, "</span>\n                        <span class=\"gt2-nav-badge\"></span>\n                    </a>")).join(""), "\n                </div>\n                <div class=\"gt2-nav-center\">\n                    <a class=\"gt2-nav-bird\" href=\"").concat(loggedIn ? "/home" : "/", "\" data-gt2-href=\"/home\">").concat(BirdSvg, "</a>\n                </div>\n                <div class=\"gt2-nav-right\">\n                    <form class=\"gt2-search\" role=\"search\">\n                        ").concat(SearchSvg, "\n                        <input type=\"search\" autocomplete=\"off\" spellcheck=\"false\" />\n                    </form>\n                    ").concat(loggedIn ? /*html*/"\n                    <button type=\"button\" class=\"gt2-nav-account\" aria-haspopup=\"menu\"><img alt=\"\" /></button>\n                    <a class=\"gt2-nav-compose\" href=\"/compose/post\" data-gt2-href=\"/compose/post\">".concat(getLocalizedString("composeNewTweet"), "</a>\n                    ") : "", "\n                </div>\n            </nav>").trim();
	  const nav = template.content.firstElementChild;

	  // route clicks through the original links so that the app navigates without a reload
	  nav.querySelectorAll("a[data-gt2-href]").forEach(a => {
	    a.addEventListener("click", event => {
	      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button != 0) return;
	      const original = findRailLink(a.dataset.gt2Href);
	      if (original) {
	        event.preventDefault();
	        if (!original.getAttribute("href").startsWith("/notifications/") || !openAllNotifications()) original.click();
	      }
	    });
	  });
	  addSearchHandler(nav.querySelector(".gt2-search"));
	  if (loggedIn) addAccountMenu(nav.querySelector(".gt2-nav-account"));
	  onNewUiLocationChange(pathname => highlightLocation(nav, pathname));

	  // insert the navbar, and again whenever the app renders the document from scratch
	  keepAlive(() => {
	    // appended to the end of <body> (it is position: fixed), so that it does not
	    // get in the way of the hydration of the app's own markup
	    if (!nav.isConnected && document.body) {
	      document.body.append(nav);
	      _logger$9.debug("added navbar");
	    }
	    // keep badges and avatar in sync with the rail
	    syncWithRail(nav);
	  });
	}

	/**
	 * Finds a link of the left rail by pathname.
	 * The app changes the notifications link to the tab opened last (/notifications/mentions).
	 * @param href the pathname
	 */
	function findRailLink(href) {
	  var _ref, _document$querySelect;
	  return (_ref = (_document$querySelect = document.querySelector("".concat(RAIL$1, " a[href=\"").concat(href, "\"]"))) !== null && _document$querySelect !== void 0 ? _document$querySelect : document.querySelector("".concat(RAIL$1, " a[href^=\"").concat(href, "?\"]"))) !== null && _ref !== void 0 ? _ref : document.querySelector("".concat(RAIL$1, " a[href^=\"").concat(href, "/\"]"));
	}

	/**
	 * Copies notification counts and the avatar from the left rail.
	 * @param nav the navbar
	 */
	function syncWithRail(nav) {
	  nav.querySelectorAll(".gt2-nav-left a[data-gt2-href]").forEach(a => {
	    const original = findRailLink(a.dataset.gt2Href);
	    const badge = a.querySelector(".gt2-nav-badge");
	    const count = original ? getBadgeCount(original) : "";
	    if (badge.textContent != count) badge.textContent = count;
	  });
	  const avatar = document.querySelector("".concat(RAIL$1, " button[data-slot=xds-menu-trigger] img"));
	  const img = nav.querySelector(".gt2-nav-account img");
	  if (avatar && img && img.src != avatar.src) img.src = avatar.src;
	}

	/**
	 * Reads the unread count of a rail link.
	 * @param link the rail link
	 * @returns the count, or an empty string
	 */
	function getBadgeCount(link) {
	  for (const e of Array.from(link.querySelectorAll("span, div"))) {
	    if (e.children.length == 0 && /^\d+\+?$/.test(e.textContent.trim())) return e.textContent.trim();
	  }
	  return "";
	}

	/**
	 * Highlights the current location in the navbar.
	 * @param nav the navbar
	 * @param pathname the current pathname
	 */
	function highlightLocation(nav, pathname) {
	  nav.querySelectorAll(".gt2-nav-left a[data-gt2-href]").forEach(a => {
	    const href = a.dataset.gt2Href;
	    a.classList.toggle("active", pathname == href || pathname.startsWith("".concat(href, "/")));
	  });
	}

	/**
	 * Handles the navbar search.
	 *
	 * The query is handed to the search box of the app so that it navigates without a reload.
	 * @param form the search form
	 */
	function addSearchHandler(form) {
	  const input = form.querySelector("input");
	  // like the classic UI, use the placeholder of the app's own search box ("Search" in the user's language)
	  input.placeholder = getLocalizedString("navSearch");
	  keepAlive(() => {
	    var _document$querySelect2;
	    const placeholder = (_document$querySelect2 = document.querySelector("aside input[type=text][placeholder]")) === null || _document$querySelect2 === void 0 ? void 0 : _document$querySelect2.placeholder;
	    if (placeholder && input.placeholder != placeholder) input.placeholder = placeholder;
	  });
	  form.addEventListener("submit", event => {
	    event.preventDefault();
	    const query = input.value.trim();
	    if (query.length == 0) return;
	    const appInput = document.querySelector("aside input[type=text], main input[type=search]");
	    if (appInput) {
	      // set the value through the native setter so that React notices it
	      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
	      setter.call(appInput, query);
	      appInput.dispatchEvent(new Event("input", {
	        bubbles: true
	      }));
	      appInput.dispatchEvent(new KeyboardEvent("keydown", {
	        key: "Enter",
	        code: "Enter",
	        keyCode: 13,
	        which: 13,
	        bubbles: true
	      }));

	      // fall back to a full navigation if the app did not react
	      setTimeout(() => {
	        if (!location.pathname.startsWith("/search")) location.assign(getSearchUrl(query));
	      }, 800);
	    } else {
	      location.assign(getSearchUrl(query));
	    }
	    input.blur();
	  });
	}

	/**
	 * Gets the url of a search.
	 * @param query the search query
	 */
	function getSearchUrl(query) {
	  return "/search?q=".concat(encodeURIComponent(query), "&src=typed_query");
	}

	/**
	 * Adds the account dropdown menu.
	 * @param button the avatar button
	 */
	function addAccountMenu(button) {
	  button.insertAdjacentHTML("afterend", /*html*/"<div class=\"gt2-nav-dropdown\" role=\"menu\" hidden></div>");
	  const menu = button.nextElementSibling;
	  const close = () => {
	    menu.hidden = true;
	    document.removeEventListener("click", outsideClick, true);
	  };
	  const outsideClick = event => {
	    if (!menu.contains(event.target) && !button.contains(event.target)) close();
	  };
	  button.addEventListener("click", () => {
	    if (!menu.hidden) {
	      close();
	      return;
	    }
	    fillAccountMenu(menu);
	    menu.hidden = false;
	    document.addEventListener("click", outsideClick, true);
	  });
	  menu.addEventListener("click", event => {
	    const item = event.target.closest("a");
	    if (!item) return;
	    close();
	    const original = item.dataset.gt2Href && findRailLink(item.dataset.gt2Href);
	    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
	    if (original) {
	      event.preventDefault();
	      original.click();
	    } else if (item.matches(".gt2-nav-dropdown-settings")) {
	      event.preventDefault();
	      openSettings();
	    }
	  });
	}

	/**
	 * Opens the settings dialog over the current page.
	 *
	 * Following a plain link to /settings loads the whole site again and shows the dialog over
	 * the home page. The app's own link is in the "more" menu of the (hidden) rail and exists only
	 * while that menu is open, so the menu is opened unseen to press the link.
	 */
	function openSettings() {
	  const trigger = document.querySelector("".concat(RAIL$1, " button[data-slot=xds-menu-trigger]:not(:has(img))"));
	  if (!trigger) {
	    location.assign("/settings");
	    return;
	  }
	  const root = document.documentElement;
	  const pressLink = () => {
	    const link = document.querySelector("[role=menu] a[href=\"/settings\"]:not(.gt2-nav-dropdown-settings)");
	    if (!link) return;
	    stop();
	    link.click();
	  };
	  const observer = new MutationObserver(pressLink);
	  const timeout = setTimeout(() => {
	    stop();
	    _logger$9.error("couldn't find the settings link of the rail");
	    location.assign("/settings");
	  }, 2000);
	  const stop = () => {
	    observer.disconnect();
	    clearTimeout(timeout);
	    // the menu fades out after the click
	    setTimeout(() => delete root.dataset.gt2OpeningSettings, 500);
	  };
	  root.dataset.gt2OpeningSettings = "";
	  observer.observe(document.body, {
	    childList: true,
	    subtree: true
	  });
	  trigger.click();
	  pressLink();
	}

	/**
	 * Fills the account dropdown with the rail links that are not in the navbar.
	 * @param menu the dropdown element
	 */
	function fillAccountMenu(menu) {
	  const inNavbar = ["/home", "/notifications", "/i/chat"];
	  const links = Array.from(document.querySelectorAll("".concat(RAIL$1, " nav a[href]"))).map(a => ({
	    href: a.getAttribute("href").split("?")[0],
	    label: a.getAttribute("aria-label") || a.textContent.trim()
	  })).filter(l => !inNavbar.some(href => l.href == href || l.href.startsWith("".concat(href, "/"))) && l.label.length > 0);
	  menu.innerHTML = [...links.map(l => /*html*/"<a role=\"menuitem\" href=\"".concat(l.href, "\" data-gt2-href=\"").concat(l.href, "\"></a>")), "<hr />", /*html*/"<a role=\"menuitem\" href=\"/settings\" class=\"gt2-nav-dropdown-settings\"></a>", /*html*/"<a role=\"menuitem\" href=\"/logout\" class=\"gt2-nav-dropdown-logout\"></a>"].join("");

	  // set labels as text to avoid injecting markup
	  const anchors = Array.from(menu.querySelectorAll("a[data-gt2-href]"));
	  anchors.forEach((a, i) => a.textContent = links[i].label);
	  menu.querySelector(".gt2-nav-dropdown-settings").textContent = getLocalizedString("navSettings");
	  menu.querySelector(".gt2-nav-dropdown-logout").textContent = getLocalizedString("navLogout");
	}

	const _logger$8 = new Logger("new-ui", "sidebar");

	/** The left navigation rail of the new web app. */
	const RAIL = "[data-app-frame-nav]";

	/**
	 * The account menu button at the bottom of the rail (account switcher, add account, logout).
	 * The "more" button uses the same slot, the account one is the one with the avatar.
	 */
	const ACCOUNT_MENU_TRIGGER = "".concat(RAIL, " button[data-slot=xds-menu-trigger]:has(img)");

	/** Minimum window width for the three column layout (same as `$three-columns-min-width` in the styles). */
	const THREE_COLUMNS_MIN_WIDTH = 1350;

	/** The same with the option smallSidebars (`$three-columns-min-width-small` in the styles). */
	const THREE_COLUMNS_MIN_WIDTH_SMALL = 1230;

	/** Graphql query that still answers with the classic `legacy` user object. */
	const USER_BY_SCREEN_NAME = "https://x.com/i/api/graphql/jMaTS-_Ea8vh9rpKggJbCQ/UserByScreenName";
	/**
	 * Entry function for the left sidebar (dashboard profile card) of the new web app.
	 */
	function initializeNewUiSidebar() {
	  var _sidebar$querySelecto;
	  if (!isLoggedIn()) return;
	  const sidebar = document.createElement("div");
	  sidebar.className = "gt2-left-sidebar";
	  sidebar.innerHTML = /*html*/"\n        <div class=\"gt2-left-sidebar-inner\">\n            ".concat(getUpdateNoticeHtml(), "\n            <div class=\"gt2-dashboard-profile\"></div>\n            <div class=\"gt2-left-trends\" hidden></div>\n        </div>");
	  const profile = sidebar.querySelector(".gt2-dashboard-profile");
	  addTrendsClickHandler(sidebar.querySelector(".gt2-left-trends"));
	  (_sidebar$querySelecto = sidebar.querySelector(".gt2-update-notice .gt2-sidebar-notice-close")) === null || _sidebar$querySelecto === void 0 || _sidebar$querySelecto.addEventListener("click", event => {
	    const notice = event.currentTarget.closest(".gt2-update-notice");
	    dismissSidebarNotice(notice.dataset.noticeId);
	    notice.remove();
	  });

	  // render the cached info right away, then refresh it once
	  const cached = GM_getValue(GM_KEYS.NEW_UI_USER_INFO, null);
	  if (cached) renderProfileCard(profile, cached);
	  let requested = false;

	  // narrow windows have no left column: like the classic layout, show the card on top of the right sidebar
	  const threeColumns = window.matchMedia("(min-width: ".concat(THREE_COLUMNS_MIN_WIDTH, "px)"));
	  const threeColumnsSmall = window.matchMedia("(min-width: ".concat(THREE_COLUMNS_MIN_WIDTH_SMALL, "px)"));
	  const placeSidebar = () => {
	    // @option leftSidebarOnly: the right sidebar holds everything, the styles put it on the left
	    // @option smallSidebars
	    if (!Settings.get("leftSidebarOnly") && (Settings.get("smallSidebars") ? threeColumnsSmall : threeColumns).matches) {
	      // the grid that holds the rail and the content column
	      const grid = document.querySelector("[data-app-frame] > div");
	      if (grid && sidebar.parentElement != grid) {
	        grid.prepend(sidebar);
	        _logger$8.debug("added left sidebar");
	      }
	      if (sidebar.classList.contains("gt2-in-right-sidebar")) sidebar.classList.remove("gt2-in-right-sidebar");
	    } else {
	      const sticky = document.querySelector("[data-app-frame] aside .sticky");
	      if (sticky && sidebar.parentElement != sticky) {
	        // after the (hidden) search box, which has to stay the first child
	        const search = Array.from(sticky.children).find(e => e.matches("div:has(input)"));
	        if (search) search.after(sidebar);else sticky.prepend(sidebar);
	        _logger$8.debug("added left sidebar to the right sidebar");
	      }
	      if (sticky && !sidebar.classList.contains("gt2-in-right-sidebar")) sidebar.classList.add("gt2-in-right-sidebar");
	    }
	  };
	  threeColumns.addEventListener("change", placeSidebar);
	  threeColumnsSmall.addEventListener("change", placeSidebar);
	  keepAlive(() => {
	    placeSidebar();
	    const trends = sidebar.querySelector(".gt2-left-trends");
	    if (Settings.get("leftTrends") && !Settings.get("hideTrends")) mirrorTrends(trends);else if (!trends.hidden) trends.hidden = true;

	    // @option updateNotifications
	    const notice = sidebar.querySelector(".gt2-update-notice");
	    if (notice && notice.hidden == Settings.get("updateNotifications")) notice.hidden = !notice.hidden;
	    if (!requested) {
	      const screenName = getOwnScreenName();
	      if (screenName) {
	        requested = true;
	        requestUserInfo(screenName, info => {
	          GM_setValue(GM_KEYS.NEW_UI_USER_INFO, info);
	          renderProfileCard(profile, info);
	        });
	      }
	    }
	  });
	}

	/**
	 * Gets the screen name of the current user from the profile link of the rail.
	 */
	function getOwnScreenName() {
	  var _icon$closest;
	  const icon = document.querySelector("".concat(RAIL, " nav a [data-icon=\"icon-person\"], ").concat(RAIL, " nav a [data-icon=\"icon-person-fill\"]"));
	  const href = icon === null || icon === void 0 || (_icon$closest = icon.closest("a")) === null || _icon$closest === void 0 ? void 0 : _icon$closest.getAttribute("href");
	  return href ? href.split("?")[0].replace(/^\//, "") : null;
	}

	/**
	 * Requests information about a user.
	 * @param screenName the screen name
	 * @param callback called with the user info
	 */
	function requestUserInfo(screenName, callback) {
	  var _document$cookie$matc;
	  const csrf = (_document$cookie$matc = document.cookie.match(/ct0=([^;]+)/)) === null || _document$cookie$matc === void 0 ? void 0 : _document$cookie$matc[1];
	  if (!csrf) {
	    _logger$8.error("no csrf token found");
	    return;
	  }
	  const variables = encodeURIComponent(JSON.stringify({
	    screen_name: screenName,
	    withHighlightedLabel: true
	  }));
	  GM_xmlhttpRequest({
	    method: "GET",
	    url: "".concat(USER_BY_SCREEN_NAME, "?variables=").concat(variables),
	    headers: {
	      authorization: "Bearer ".concat(PUBLIC_BEARER),
	      "x-csrf-token": csrf,
	      "x-twitter-active-user": "yes",
	      "x-twitter-auth-type": "OAuth2Session",
	      "x-twitter-client-language": getLanguage()
	    },
	    onload: res => {
	      if (res.status != 200) {
	        _logger$8.error("user request failed with status ".concat(res.status));
	        return;
	      }
	      try {
	        var _json$data$user$resul, _json$data, _json$data2, _legacy$profile_image, _legacy$profile_banne;
	        const json = JSON.parse(res.responseText);
	        // the old query id answers with data.user.legacy, newer ones with data.user.result.legacy
	        const user = (_json$data$user$resul = json === null || json === void 0 || (_json$data = json.data) === null || _json$data === void 0 || (_json$data = _json$data.user) === null || _json$data === void 0 ? void 0 : _json$data.result) !== null && _json$data$user$resul !== void 0 ? _json$data$user$resul : json === null || json === void 0 || (_json$data2 = json.data) === null || _json$data2 === void 0 ? void 0 : _json$data2.user;
	        const legacy = user === null || user === void 0 ? void 0 : user.legacy;
	        if (!legacy) {
	          _logger$8.error("unexpected user response", json);
	          return;
	        }
	        callback({
	          screenName: legacy.screen_name,
	          name: legacy.name,
	          avatarUrl: ((_legacy$profile_image = legacy.profile_image_url_https) !== null && _legacy$profile_image !== void 0 ? _legacy$profile_image : "").replace("_normal", "_bigger"),
	          bannerUrl: (_legacy$profile_banne = legacy.profile_banner_url) !== null && _legacy$profile_banne !== void 0 ? _legacy$profile_banne : "",
	          tweets: legacy.statuses_count,
	          following: legacy.friends_count,
	          followers: legacy.followers_count
	        });
	      } catch (e) {
	        _logger$8.error(e);
	      }
	    }
	  });
	}

	/**
	 * Renders the profile card.
	 * @param sidebar the profile card element
	 * @param info the user info
	 */
	function renderProfileCard(sidebar, info) {
	  var _document$querySelect;
	  const href = "/".concat(info.screenName);
	  sidebar.innerHTML = /*html*/"\n            <a class=\"gt2-banner\" href=\"".concat(href, "\"></a>\n            <div class=\"gt2-dashboard-profile-body\">\n                <a class=\"gt2-avatar\" href=\"").concat(href, "\"><img alt=\"\" /></a>\n                <div class=\"gt2-user\">\n                    <a class=\"gt2-name\" href=\"").concat(href, "\"></a>\n                    <a class=\"gt2-screenname\" href=\"").concat(href, "\"></a>\n                </div>\n                <button type=\"button\" class=\"gt2-toggle-acc-switcher-dropdown\" aria-haspopup=\"menu\">").concat(MoreHoriz, "</button>\n                <div class=\"gt2-stats\">\n                    <a href=\"").concat(href, "\"><span class=\"gt2-stats-label\">").concat(getLocalizedString("statsTweets"), "</span><span class=\"gt2-stats-value\" data-key=\"tweets\"></span></a>\n                    <a href=\"").concat(href, "/following\"><span class=\"gt2-stats-label\">").concat(getLocalizedString("statsFollowing"), "</span><span class=\"gt2-stats-value\" data-key=\"following\"></span></a>\n                    <a href=\"").concat(href, "/followers\"><span class=\"gt2-stats-label\">").concat(getLocalizedString("statsFollowers"), "</span><span class=\"gt2-stats-value\" data-key=\"followers\"></span></a>\n                </div>\n            </div>");

	  // user controlled values are set as text / properties, never as markup
	  const banner = sidebar.querySelector(".gt2-banner");
	  if (info.bannerUrl) banner.style.backgroundImage = "url(\"".concat(encodeURI(info.bannerUrl), "/600x200\")");
	  sidebar.querySelector("img").src = info.avatarUrl;
	  sidebar.querySelector(".gt2-name").textContent = info.name;
	  sidebar.querySelector(".gt2-screenname").textContent = "@".concat(info.screenName);
	  const format = new Intl.NumberFormat(getLanguage());
	  sidebar.querySelectorAll(".gt2-stats-value").forEach(e => {
	    const value = info[e.dataset.key];
	    e.textContent = typeof value == "number" ? format.format(value) : "";
	  });
	  const accSwitcher = sidebar.querySelector(".gt2-toggle-acc-switcher-dropdown");
	  const triggerLabel = (_document$querySelect = document.querySelector(ACCOUNT_MENU_TRIGGER)) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.getAttribute("aria-label");
	  if (triggerLabel) accSwitcher.setAttribute("aria-label", triggerLabel);
	  accSwitcher.addEventListener("click", () => openAccountMenu(accSwitcher));

	  // navigate inside the app where the rail has a matching link
	  sidebar.querySelectorAll("a").forEach(a => {
	    a.addEventListener("click", event => {
	      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button != 0) return;
	      const original = document.querySelector("".concat(RAIL, " a[href=\"").concat(a.getAttribute("href"), "\"]"));
	      if (original) {
	        event.preventDefault();
	        original.click();
	      }
	    });
	  });
	}

	/**
	 * Opens the account menu of the (hidden) rail and places it below the given button.
	 * The menu holds the account switcher, so it has to stay reachable without the rail.
	 * @param button the "..." button of the profile card
	 */
	function openAccountMenu(button) {
	  const trigger = document.querySelector(ACCOUNT_MENU_TRIGGER);
	  if (!trigger) {
	    _logger$8.error("couldn't find the account menu of the rail");
	    return;
	  }
	  trigger.click();

	  // the menu is positioned next to the hidden rail, move it below our button
	  const place = menu => {
	    var _ref;
	    // the positioner is the closest ancestor with an inline position
	    let popover = menu;
	    while (popover.parentElement && popover.parentElement != document.body && !popover.style.position) popover = popover.parentElement;
	    if (!popover.style.position) popover = menu;
	    let container = (_ref = popover.offsetParent) !== null && _ref !== void 0 ? _ref : document.documentElement;
	    if (container == document.body && getComputedStyle(document.body).position == "static") container = document.documentElement;
	    const rect = button.getBoundingClientRect();
	    const containerRect = container.getBoundingClientRect();
	    popover.dataset.gt2AccSwitcher = "";
	    popover.style.setProperty("--gt2-acc-switcher-left", "".concat(Math.max(8, rect.right - popover.offsetWidth) - containerRect.left, "px"));
	    popover.style.setProperty("--gt2-acc-switcher-top", "".concat(rect.bottom + 4 - containerRect.top, "px"));
	  };

	  // the menu is labelled by its trigger
	  const started = Date.now();
	  const waitForMenu = () => {
	    const menu = Array.from(document.querySelectorAll("[role=menu][aria-labelledby=\"".concat(trigger.id, "\"]"))).find(m => !m.hidden && m.offsetWidth > 0);
	    if (menu) place(menu);else if (Date.now() - started < 3000) requestAnimationFrame(waitForMenu);
	  };
	  requestAnimationFrame(waitForMenu);
	}

	/**
	 * Gets the trends section of the right sidebar.
	 */
	function getTrendsSection() {
	  return document.querySelector("aside .sticky > section:has(a[href^=\"/explore\"])");
	}
	let _lastTrendsText = null;

	/**
	 * Shows a copy of the trends in the left sidebar.
	 *
	 * Moving the section would break the app as soon as it renders the right
	 * sidebar again, so the original stays in place (hidden by css) and a copy is
	 * shown instead. Clicks on the copy are forwarded to the original.
	 * @param container the container in the left sidebar
	 */
	function mirrorTrends(container) {
	  const original = getTrendsSection();
	  if (!original) {
	    container.hidden = true;
	    return;
	  }

	  // the ads are marked in src/ts/new-ui/timeline.ts, possibly later than the first copy
	  const text = original.textContent + original.querySelectorAll("[data-gt2-ad]").length;
	  if (text == _lastTrendsText && container.childElementCount > 0) {
	    if (container.hidden) container.hidden = false;
	    return;
	  }
	  _lastTrendsText = text;
	  const copy = original.cloneNode(true);
	  copy.querySelectorAll("button").forEach(b => b.remove());
	  container.replaceChildren(copy);
	  container.hidden = false;
	  _logger$8.debug("updated trends in left sidebar");
	}

	/**
	 * Forwards clicks on the trends copy to the original links.
	 */
	function addTrendsClickHandler(container) {
	  // trend rows are not links but elements with data-href, handled by the app
	  const selector = "a[href], [data-href]";
	  container.addEventListener("click", event => {
	    var _target$getAttribute, _getTrendsSection, _original$getAttribut;
	    const target = event.target.closest(selector);
	    if (!target || !container.contains(target)) return;
	    const href = (_target$getAttribute = target.getAttribute("href")) !== null && _target$getAttribute !== void 0 ? _target$getAttribute : target.dataset.href;
	    const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.button != 0;
	    event.preventDefault();
	    event.stopPropagation();
	    if (newTab) {
	      window.open(href, "_blank");
	      return;
	    }
	    const index = Array.from(container.querySelectorAll(selector)).indexOf(target);
	    const original = (_getTrendsSection = getTrendsSection()) === null || _getTrendsSection === void 0 ? void 0 : _getTrendsSection.querySelectorAll(selector)[index];
	    if (original && ((_original$getAttribut = original.getAttribute("href")) !== null && _original$getAttribut !== void 0 ? _original$getAttribut : original.dataset.href) == href) original.click();else location.assign(href);
	  });
	}

	/**
	 * Gets the HTML of the update notice of the current version (shown until dismissed).
	 */
	function getUpdateNoticeHtml() {
	  const version = GM_info.script.version;
	  const key = "gt2-update-".concat(version);
	  if (isSidebarNoticeDismissed(key)) return "";

	  // the version comes from our own script header
	  return /*html*/"\n        <div class=\"gt2-update-notice\" hidden data-notice-id=\"".concat(key, "\">\n            <div class=\"gt2-sidebar-notice-header\">\n                <span>GoodTwitter2</span>\n                <button type=\"button\" class=\"gt2-sidebar-notice-close\">").concat(CloseSvg, "</button>\n            </div>\n            <div class=\"gt2-sidebar-notice-content\">\n                ").concat(CheckSvg, "\n                <span>").concat(getLocalizedString("updatedInfo").replace("$version$", "v".concat(version)), "<br />\n                <a href=\"").concat(getChangelogUrl(version), "\" target=\"_blank\" rel=\"noopener\">").concat(getLocalizedString("updatedInfoChangelog"), "</a></span>\n            </div>\n        </div>");
	}

	const _logger$7 = new Logger("new-ui", "favicon");

	/**
	 * Replaces the X favicon with the Twitter bird.
	 * @option birdIcon
	 */
	function initializeNewUiFavicon() {
	  const svg = BirdSvg.replace(/\s+class="[^"]*"/, "").replace("<svg", "<svg fill=\"#1da1f2\"");
	  const link = document.createElement("link");
	  link.rel = "icon";
	  link.type = "image/svg+xml";
	  link.className = "gt2-favicon";
	  link.href = "data:image/svg+xml,".concat(encodeURIComponent(svg));

	  // browsers don't agree on which icon they use: Chrome the last link, Firefox the one that was
	  // added or changed last. So X's link must not be an icon at all, or it wins in Firefox
	  // whenever the app changes it (e.g. for new notifications).
	  const update = () => {
	    const head = document.head;
	    if (!head) return;
	    if (!Settings.get("birdIcon")) {
	      if (link.isConnected) {
	        link.remove();
	        head.querySelectorAll("link[data-gt2-original-rel]").forEach(e => {
	          e.rel = e.dataset.gt2OriginalRel;
	          delete e.dataset.gt2OriginalRel;
	          // Firefox only notices changes of the address
	          e.href = e.href;
	        });
	        _logger$7.debug("restored the favicon");
	      }
	      return;
	    }
	    const icons = Array.from(head.querySelectorAll("link[rel~=icon]")).filter(e => e != link);
	    for (const icon of icons) {
	      icon.dataset.gt2OriginalRel = icon.rel;
	      icon.rel = "gt2-original-icon";
	    }
	    if (icons.length > 0 || !link.isConnected) {
	      // also when it is there already, because Firefox may have loaded X's icon meanwhile
	      head.append(link);
	      _logger$7.debug("set favicon to the twitter bird");
	    }
	  };
	  keepAlive(update);

	  // the app may also turn its link into an icon again
	  new MutationObserver(update).observe(document, {
	    subtree: true,
	    attributes: true,
	    attributeFilter: ["rel"]
	  });
	}

	var esnext_map_deleteAll = {};

	var mapHelpers;
	var hasRequiredMapHelpers;

	function requireMapHelpers () {
		if (hasRequiredMapHelpers) return mapHelpers;
		hasRequiredMapHelpers = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// eslint-disable-next-line es/no-map -- safe
		var MapPrototype = Map.prototype;

		mapHelpers = {
		  // eslint-disable-next-line es/no-map -- safe
		  Map: Map,
		  set: uncurryThis(MapPrototype.set),
		  get: uncurryThis(MapPrototype.get),
		  has: uncurryThis(MapPrototype.has),
		  remove: uncurryThis(MapPrototype['delete']),
		  proto: MapPrototype
		};
		return mapHelpers;
	}

	var aMap;
	var hasRequiredAMap;

	function requireAMap () {
		if (hasRequiredAMap) return aMap;
		hasRequiredAMap = 1;
		var has = requireMapHelpers().has;

		// Perform ? RequireInternalSlot(M, [[MapData]])
		aMap = function (it) {
		  has(it);
		  return it;
		};
		return aMap;
	}

	var hasRequiredEsnext_map_deleteAll;

	function requireEsnext_map_deleteAll () {
		if (hasRequiredEsnext_map_deleteAll) return esnext_map_deleteAll;
		hasRequiredEsnext_map_deleteAll = 1;
		var $ = require_export();
		var aMap = requireAMap();
		var remove = requireMapHelpers().remove;

		// `Map.prototype.deleteAll` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  deleteAll: function deleteAll(/* ...elements */) {
		    var collection = aMap(this);
		    var allDeleted = true;
		    var wasDeleted;
		    for (var k = 0, len = arguments.length; k < len; k++) {
		      wasDeleted = remove(collection, arguments[k]);
		      allDeleted = allDeleted && wasDeleted;
		    } return !!allDeleted;
		  }
		});
		return esnext_map_deleteAll;
	}

	requireEsnext_map_deleteAll();

	var esnext_map_emplace = {};

	var hasRequiredEsnext_map_emplace;

	function requireEsnext_map_emplace () {
		if (hasRequiredEsnext_map_emplace) return esnext_map_emplace;
		hasRequiredEsnext_map_emplace = 1;
		var $ = require_export();
		var aMap = requireAMap();
		var MapHelpers = requireMapHelpers();

		var get = MapHelpers.get;
		var has = MapHelpers.has;
		var set = MapHelpers.set;

		// `Map.prototype.emplace` method
		// https://github.com/tc39/proposal-upsert
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  emplace: function emplace(key, handler) {
		    var map = aMap(this);
		    var value, inserted;
		    if (has(map, key)) {
		      value = get(map, key);
		      if ('update' in handler) {
		        value = handler.update(value, key, map);
		        set(map, key, value);
		      } return value;
		    }
		    inserted = handler.insert(key, map);
		    set(map, key, inserted);
		    return inserted;
		  }
		});
		return esnext_map_emplace;
	}

	requireEsnext_map_emplace();

	var esnext_map_every = {};

	var iterateSimple;
	var hasRequiredIterateSimple;

	function requireIterateSimple () {
		if (hasRequiredIterateSimple) return iterateSimple;
		hasRequiredIterateSimple = 1;
		var call = requireFunctionCall();

		iterateSimple = function (record, fn, ITERATOR_INSTEAD_OF_RECORD) {
		  var iterator = ITERATOR_INSTEAD_OF_RECORD ? record : record.iterator;
		  var next = record.next;
		  var step, result;
		  while (!(step = call(next, iterator)).done) {
		    result = fn(step.value);
		    if (result !== undefined) return result;
		  }
		};
		return iterateSimple;
	}

	var mapIterate;
	var hasRequiredMapIterate;

	function requireMapIterate () {
		if (hasRequiredMapIterate) return mapIterate;
		hasRequiredMapIterate = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var iterateSimple = requireIterateSimple();
		var MapHelpers = requireMapHelpers();

		var Map = MapHelpers.Map;
		var MapPrototype = MapHelpers.proto;
		var forEach = uncurryThis(MapPrototype.forEach);
		var entries = uncurryThis(MapPrototype.entries);
		var next = entries(new Map()).next;

		mapIterate = function (map, fn, interruptible) {
		  return interruptible ? iterateSimple({ iterator: entries(map), next: next }, function (entry) {
		    return fn(entry[1], entry[0]);
		  }) : forEach(map, fn);
		};
		return mapIterate;
	}

	var hasRequiredEsnext_map_every;

	function requireEsnext_map_every () {
		if (hasRequiredEsnext_map_every) return esnext_map_every;
		hasRequiredEsnext_map_every = 1;
		var $ = require_export();
		var bind = requireFunctionBindContext();
		var aMap = requireAMap();
		var iterate = requireMapIterate();

		// `Map.prototype.every` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  every: function every(callbackfn /* , thisArg */) {
		    var map = aMap(this);
		    var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    return iterate(map, function (value, key) {
		      if (!boundFunction(value, key, map)) return false;
		    }, true) !== false;
		  }
		});
		return esnext_map_every;
	}

	requireEsnext_map_every();

	var esnext_map_filter = {};

	var hasRequiredEsnext_map_filter;

	function requireEsnext_map_filter () {
		if (hasRequiredEsnext_map_filter) return esnext_map_filter;
		hasRequiredEsnext_map_filter = 1;
		var $ = require_export();
		var bind = requireFunctionBindContext();
		var aMap = requireAMap();
		var MapHelpers = requireMapHelpers();
		var iterate = requireMapIterate();

		var Map = MapHelpers.Map;
		var set = MapHelpers.set;

		// `Map.prototype.filter` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  filter: function filter(callbackfn /* , thisArg */) {
		    var map = aMap(this);
		    var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    var newMap = new Map();
		    iterate(map, function (value, key) {
		      if (boundFunction(value, key, map)) set(newMap, key, value);
		    });
		    return newMap;
		  }
		});
		return esnext_map_filter;
	}

	requireEsnext_map_filter();

	var esnext_map_find = {};

	var hasRequiredEsnext_map_find;

	function requireEsnext_map_find () {
		if (hasRequiredEsnext_map_find) return esnext_map_find;
		hasRequiredEsnext_map_find = 1;
		var $ = require_export();
		var bind = requireFunctionBindContext();
		var aMap = requireAMap();
		var iterate = requireMapIterate();

		// `Map.prototype.find` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  find: function find(callbackfn /* , thisArg */) {
		    var map = aMap(this);
		    var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    var result = iterate(map, function (value, key) {
		      if (boundFunction(value, key, map)) return { value: value };
		    }, true);
		    return result && result.value;
		  }
		});
		return esnext_map_find;
	}

	requireEsnext_map_find();

	var esnext_map_findKey = {};

	var hasRequiredEsnext_map_findKey;

	function requireEsnext_map_findKey () {
		if (hasRequiredEsnext_map_findKey) return esnext_map_findKey;
		hasRequiredEsnext_map_findKey = 1;
		var $ = require_export();
		var bind = requireFunctionBindContext();
		var aMap = requireAMap();
		var iterate = requireMapIterate();

		// `Map.prototype.findKey` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  findKey: function findKey(callbackfn /* , thisArg */) {
		    var map = aMap(this);
		    var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    var result = iterate(map, function (value, key) {
		      if (boundFunction(value, key, map)) return { key: key };
		    }, true);
		    return result && result.key;
		  }
		});
		return esnext_map_findKey;
	}

	requireEsnext_map_findKey();

	var esnext_map_includes = {};

	var sameValueZero;
	var hasRequiredSameValueZero;

	function requireSameValueZero () {
		if (hasRequiredSameValueZero) return sameValueZero;
		hasRequiredSameValueZero = 1;
		// `SameValueZero` abstract operation
		// https://tc39.es/ecma262/#sec-samevaluezero
		sameValueZero = function (x, y) {
		  // eslint-disable-next-line no-self-compare -- NaN check
		  return x === y || x !== x && y !== y;
		};
		return sameValueZero;
	}

	var hasRequiredEsnext_map_includes;

	function requireEsnext_map_includes () {
		if (hasRequiredEsnext_map_includes) return esnext_map_includes;
		hasRequiredEsnext_map_includes = 1;
		var $ = require_export();
		var sameValueZero = requireSameValueZero();
		var aMap = requireAMap();
		var iterate = requireMapIterate();

		// `Map.prototype.includes` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  includes: function includes(searchElement) {
		    return iterate(aMap(this), function (value) {
		      if (sameValueZero(value, searchElement)) return true;
		    }, true) === true;
		  }
		});
		return esnext_map_includes;
	}

	requireEsnext_map_includes();

	var esnext_map_keyOf = {};

	var hasRequiredEsnext_map_keyOf;

	function requireEsnext_map_keyOf () {
		if (hasRequiredEsnext_map_keyOf) return esnext_map_keyOf;
		hasRequiredEsnext_map_keyOf = 1;
		var $ = require_export();
		var aMap = requireAMap();
		var iterate = requireMapIterate();

		// `Map.prototype.keyOf` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  keyOf: function keyOf(searchElement) {
		    var result = iterate(aMap(this), function (value, key) {
		      if (value === searchElement) return { key: key };
		    }, true);
		    return result && result.key;
		  }
		});
		return esnext_map_keyOf;
	}

	requireEsnext_map_keyOf();

	var esnext_map_mapKeys = {};

	var hasRequiredEsnext_map_mapKeys;

	function requireEsnext_map_mapKeys () {
		if (hasRequiredEsnext_map_mapKeys) return esnext_map_mapKeys;
		hasRequiredEsnext_map_mapKeys = 1;
		var $ = require_export();
		var bind = requireFunctionBindContext();
		var aMap = requireAMap();
		var MapHelpers = requireMapHelpers();
		var iterate = requireMapIterate();

		var Map = MapHelpers.Map;
		var set = MapHelpers.set;

		// `Map.prototype.mapKeys` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  mapKeys: function mapKeys(callbackfn /* , thisArg */) {
		    var map = aMap(this);
		    var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    var newMap = new Map();
		    iterate(map, function (value, key) {
		      set(newMap, boundFunction(value, key, map), value);
		    });
		    return newMap;
		  }
		});
		return esnext_map_mapKeys;
	}

	requireEsnext_map_mapKeys();

	var esnext_map_mapValues = {};

	var hasRequiredEsnext_map_mapValues;

	function requireEsnext_map_mapValues () {
		if (hasRequiredEsnext_map_mapValues) return esnext_map_mapValues;
		hasRequiredEsnext_map_mapValues = 1;
		var $ = require_export();
		var bind = requireFunctionBindContext();
		var aMap = requireAMap();
		var MapHelpers = requireMapHelpers();
		var iterate = requireMapIterate();

		var Map = MapHelpers.Map;
		var set = MapHelpers.set;

		// `Map.prototype.mapValues` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  mapValues: function mapValues(callbackfn /* , thisArg */) {
		    var map = aMap(this);
		    var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    var newMap = new Map();
		    iterate(map, function (value, key) {
		      set(newMap, key, boundFunction(value, key, map));
		    });
		    return newMap;
		  }
		});
		return esnext_map_mapValues;
	}

	requireEsnext_map_mapValues();

	var esnext_map_merge = {};

	var hasRequiredEsnext_map_merge;

	function requireEsnext_map_merge () {
		if (hasRequiredEsnext_map_merge) return esnext_map_merge;
		hasRequiredEsnext_map_merge = 1;
		var $ = require_export();
		var aMap = requireAMap();
		var iterate = requireIterate();
		var set = requireMapHelpers().set;

		// `Map.prototype.merge` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, arity: 1, forced: true }, {
		  // eslint-disable-next-line no-unused-vars -- required for `.length`
		  merge: function merge(iterable /* ...iterables */) {
		    var map = aMap(this);
		    var argumentsLength = arguments.length;
		    var i = 0;
		    while (i < argumentsLength) {
		      iterate(arguments[i++], function (key, value) {
		        set(map, key, value);
		      }, { AS_ENTRIES: true });
		    }
		    return map;
		  }
		});
		return esnext_map_merge;
	}

	requireEsnext_map_merge();

	var esnext_map_reduce = {};

	var hasRequiredEsnext_map_reduce;

	function requireEsnext_map_reduce () {
		if (hasRequiredEsnext_map_reduce) return esnext_map_reduce;
		hasRequiredEsnext_map_reduce = 1;
		var $ = require_export();
		var aCallable = requireACallable();
		var aMap = requireAMap();
		var iterate = requireMapIterate();

		var $TypeError = TypeError;

		// `Map.prototype.reduce` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  reduce: function reduce(callbackfn /* , initialValue */) {
		    var map = aMap(this);
		    var noInitial = arguments.length < 2;
		    var accumulator = noInitial ? undefined : arguments[1];
		    aCallable(callbackfn);
		    iterate(map, function (value, key) {
		      if (noInitial) {
		        noInitial = false;
		        accumulator = value;
		      } else {
		        accumulator = callbackfn(accumulator, value, key, map);
		      }
		    });
		    if (noInitial) throw new $TypeError('Reduce of empty map with no initial value');
		    return accumulator;
		  }
		});
		return esnext_map_reduce;
	}

	requireEsnext_map_reduce();

	var esnext_map_some = {};

	var hasRequiredEsnext_map_some;

	function requireEsnext_map_some () {
		if (hasRequiredEsnext_map_some) return esnext_map_some;
		hasRequiredEsnext_map_some = 1;
		var $ = require_export();
		var bind = requireFunctionBindContext();
		var aMap = requireAMap();
		var iterate = requireMapIterate();

		// `Map.prototype.some` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  some: function some(callbackfn /* , thisArg */) {
		    var map = aMap(this);
		    var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
		    return iterate(map, function (value, key) {
		      if (boundFunction(value, key, map)) return true;
		    }, true) === true;
		  }
		});
		return esnext_map_some;
	}

	requireEsnext_map_some();

	var esnext_map_update = {};

	var hasRequiredEsnext_map_update;

	function requireEsnext_map_update () {
		if (hasRequiredEsnext_map_update) return esnext_map_update;
		hasRequiredEsnext_map_update = 1;
		var $ = require_export();
		var aCallable = requireACallable();
		var aMap = requireAMap();
		var MapHelpers = requireMapHelpers();

		var $TypeError = TypeError;
		var get = MapHelpers.get;
		var has = MapHelpers.has;
		var set = MapHelpers.set;

		// `Map.prototype.update` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'Map', proto: true, real: true, forced: true }, {
		  update: function update(key, callback /* , thunk */) {
		    var map = aMap(this);
		    var length = arguments.length;
		    aCallable(callback);
		    var isPresentInMap = has(map, key);
		    if (!isPresentInMap && length < 3) {
		      throw new $TypeError('Updating absent value');
		    }
		    var value = isPresentInMap ? get(map, key) : aCallable(length > 2 ? arguments[2] : undefined)(key, map);
		    set(map, key, callback(value, key, map));
		    return map;
		  }
		});
		return esnext_map_update;
	}

	requireEsnext_map_update();

	var esnext_weakSet_addAll = {};

	var weakSetHelpers;
	var hasRequiredWeakSetHelpers;

	function requireWeakSetHelpers () {
		if (hasRequiredWeakSetHelpers) return weakSetHelpers;
		hasRequiredWeakSetHelpers = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// eslint-disable-next-line es/no-weak-set -- safe
		var WeakSetPrototype = WeakSet.prototype;

		weakSetHelpers = {
		  // eslint-disable-next-line es/no-weak-set -- safe
		  WeakSet: WeakSet,
		  add: uncurryThis(WeakSetPrototype.add),
		  has: uncurryThis(WeakSetPrototype.has),
		  remove: uncurryThis(WeakSetPrototype['delete'])
		};
		return weakSetHelpers;
	}

	var aWeakSet;
	var hasRequiredAWeakSet;

	function requireAWeakSet () {
		if (hasRequiredAWeakSet) return aWeakSet;
		hasRequiredAWeakSet = 1;
		var has = requireWeakSetHelpers().has;

		// Perform ? RequireInternalSlot(M, [[WeakSetData]])
		aWeakSet = function (it) {
		  has(it);
		  return it;
		};
		return aWeakSet;
	}

	var hasRequiredEsnext_weakSet_addAll;

	function requireEsnext_weakSet_addAll () {
		if (hasRequiredEsnext_weakSet_addAll) return esnext_weakSet_addAll;
		hasRequiredEsnext_weakSet_addAll = 1;
		var $ = require_export();
		var aWeakSet = requireAWeakSet();
		var add = requireWeakSetHelpers().add;

		// `WeakSet.prototype.addAll` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'WeakSet', proto: true, real: true, forced: true }, {
		  addAll: function addAll(/* ...elements */) {
		    var set = aWeakSet(this);
		    for (var k = 0, len = arguments.length; k < len; k++) {
		      add(set, arguments[k]);
		    } return set;
		  }
		});
		return esnext_weakSet_addAll;
	}

	requireEsnext_weakSet_addAll();

	var esnext_weakSet_deleteAll = {};

	var hasRequiredEsnext_weakSet_deleteAll;

	function requireEsnext_weakSet_deleteAll () {
		if (hasRequiredEsnext_weakSet_deleteAll) return esnext_weakSet_deleteAll;
		hasRequiredEsnext_weakSet_deleteAll = 1;
		var $ = require_export();
		var aWeakSet = requireAWeakSet();
		var remove = requireWeakSetHelpers().remove;

		// `WeakSet.prototype.deleteAll` method
		// https://github.com/tc39/proposal-collection-methods
		$({ target: 'WeakSet', proto: true, real: true, forced: true }, {
		  deleteAll: function deleteAll(/* ...elements */) {
		    var collection = aWeakSet(this);
		    var allDeleted = true;
		    var wasDeleted;
		    for (var k = 0, len = arguments.length; k < len; k++) {
		      wasDeleted = remove(collection, arguments[k]);
		      allDeleted = allDeleted && wasDeleted;
		    } return !!allDeleted;
		  }
		});
		return esnext_weakSet_deleteAll;
	}

	requireEsnext_weakSet_deleteAll();

	const _logger$6 = new Logger("new-ui", "timeline");

	/**
	 * Switches the home timeline to "Following" each time the home page is opened.
	 * The user can still switch back to "For you" afterwards.
	 * @option forceLatest
	 */
	function initializeNewUiLatestTweets() {
	  let stop = null;
	  onNewUiLocationChange(pathname => {
	    var _stop;
	    (_stop = stop) === null || _stop === void 0 || _stop();
	    stop = null;
	    if (pathname != "/home" || !Settings.get("forceLatest")) return;

	    // The tabs may be rendered on the server and become interactive only after
	    // hydration, which also resets them. So keep switching for a few seconds,
	    // until the user picks a tab themselves.
	    const selector = "main [role=tablist] > [role=tab][data-pinned-timeline=following]";
	    let lastClick = 0;
	    const trySwitch = () => {
	      const tab = document.querySelector(selector);
	      if (!tab || tab.getAttribute("aria-selected") == "true" || Date.now() - lastClick < 300) return;
	      lastClick = Date.now();
	      tab.click();
	      _logger$6.debug("switched to the following timeline");
	    };
	    const onUserInput = event => {
	      var _closest, _ref, _stop2;
	      if ((_closest = (_ref = event.target).closest) !== null && _closest !== void 0 && _closest.call(_ref, "main [role=tablist]")) (_stop2 = stop) === null || _stop2 === void 0 || _stop2();
	    };
	    const observer = new MutationObserver(trySwitch);
	    observer.observe(document.documentElement, {
	      childList: true,
	      subtree: true,
	      attributes: true,
	      attributeFilter: ["aria-selected"]
	    });
	    document.addEventListener("pointerdown", onUserInput, true);
	    document.addEventListener("keydown", onUserInput, true);
	    const timeout = setTimeout(() => {
	      var _stop3;
	      return (_stop3 = stop) === null || _stop3 === void 0 ? void 0 : _stop3();
	    }, 8000);
	    stop = () => {
	      observer.disconnect();
	      document.removeEventListener("pointerdown", onUserInput, true);
	      document.removeEventListener("keydown", onUserInput, true);
	      clearTimeout(timeout);
	      stop = null;
	    };
	    trySwitch();
	  });
	}

	/**
	 * Marks the "Discover more" section of the tweet page, which is hidden by css.
	 *
	 * The section is a single row of the list of replies. Nothing in the DOM tells it apart
	 * from the other rows, but React's key of the row is the entry id of the timeline.
	 * The rows are marked even when the option is off, so that toggling it has an effect right away.
	 * @option hideMoreTweets
	 */
	function initializeNewUiHideMoreTweets() {
	  keepAlive(() => {
	    if (document.documentElement.dataset.gt2Page != "tweet") return;
	    for (const row of Array.from(document.querySelectorAll("main li[data-index]"))) {
	      var _getEntryId$startsWit, _getEntryId;
	      const isMoreTweets = (_getEntryId$startsWit = (_getEntryId = getEntryId(row)) === null || _getEntryId === void 0 ? void 0 : _getEntryId.startsWith("tweetdetailrelatedtweets")) !== null && _getEntryId$startsWit !== void 0 ? _getEntryId$startsWit : false;
	      if (row.hasAttribute("data-gt2-more-tweets") == isMoreTweets) continue;
	      row.toggleAttribute("data-gt2-more-tweets", isMoreTweets);
	      _logger$6.debug(isMoreTweets ? "marked the \"discover more\" section" : "row is no longer marked");
	    }
	  });
	}

	/**
	 * Marks the "Relevant people" between the tweets of a news story, which are hidden by css.
	 * Like the "Discover more" section, only the entry id tells them apart from other rows.
	 * @option hideRelevantPeople
	 */
	function initializeNewUiHideRelevantPeople() {
	  keepAlive(() => {
	    if (!location.pathname.startsWith("/i/trending/")) return;
	    for (const row of Array.from(document.querySelectorAll("main li[data-index]"))) {
	      var _getEntryId$startsWit2, _getEntryId2;
	      const isRelevantPeople = (_getEntryId$startsWit2 = (_getEntryId2 = getEntryId(row)) === null || _getEntryId2 === void 0 ? void 0 : _getEntryId2.startsWith("trends-accounts-")) !== null && _getEntryId$startsWit2 !== void 0 ? _getEntryId$startsWit2 : false;
	      if (row.hasAttribute("data-gt2-relevant-people") != isRelevantPeople) row.toggleAttribute("data-gt2-relevant-people", isRelevantPeople);
	    }
	  });
	}

	/**
	 * Gets the timeline entry id of a row of a timeline.
	 * @param row the row (li[data-index])
	 */
	function getEntryId(row) {
	  let fiber = getFiber(row);
	  // the key is on the component around the row
	  for (let i = 0; fiber && i < 4; i++, fiber = fiber.return) {
	    if (typeof fiber.key == "string") return fiber.key;
	  }
	  return null;
	}

	/**
	 * Marks the ads in timelines, replies and trends, which are hidden by css.
	 * Has to be initialized before the sidebar, which copies the marked trends.
	 *
	 * The label of an ad is only a localized text, but the component around the tweet has
	 * the data of the ad (`promotion`), which is null for all other tweets.
	 * The tweets are marked even when the option is off, so that toggling it has an effect right away.
	 * @option hideAds
	 */
	function initializeNewUiHideAds() {
	  keepAlive(() => {
	    for (const article of Array.from(document.querySelectorAll("main li[data-index] article"))) {
	      var _article$closest;
	      const row = article.closest("li[data-index]");
	      // a row can also hold a conversation or a list of tweets, of which only the ad has to go
	      const target = row.querySelectorAll("article").length == 1 ? row : (_article$closest = article.closest("[role=article]")) !== null && _article$closest !== void 0 ? _article$closest : article;
	      markAd(target, isAd(article));
	    }

	    // trends in the sidebar and on the explore page (with the big ad on top)
	    for (const trend of Array.from(document.querySelectorAll("aside section [data-href], main li[data-index]:not(:has(article)) [data-href]"))) {
	      const row = trend.closest("main li[data-index]");
	      markAd((row === null || row === void 0 ? void 0 : row.querySelectorAll("[data-href]").length) == 1 ? row : trend, isPromotedTrend(trend));
	    }
	  });
	}
	function markAd(element, ad) {
	  if (element.hasAttribute("data-gt2-ad") != ad) element.toggleAttribute("data-gt2-ad", ad);
	}

	/**
	 * Checks whether a tweet is an ad.
	 * @param article the tweet
	 */
	function isAd(article) {
	  let fiber = getFiber(article);
	  // the components of the tweet are at most 10 levels above
	  for (let i = 0; fiber && i < 14; i++, fiber = fiber.return) {
	    var _fiber$memoizedProps;
	    if ((_fiber$memoizedProps = fiber.memoizedProps) !== null && _fiber$memoizedProps !== void 0 && _fiber$memoizedProps.promotion) return true;
	  }
	  return false;
	}

	/**
	 * Checks whether a trend is an ad, by the data the app has loaded.
	 * The icon next to "Promoted" is not enough: it may be missing, e.g. when the user blocked the advertiser.
	 * @param trend the element of the trend
	 */
	function isPromotedTrend(trend) {
	  try {
	    let source = null;
	    let fiber = getFiber(trend);
	    // the trend and its timeline item are 3 and 4 levels above
	    for (let i = 0; fiber && i < 7; i++, fiber = fiber.return) {
	      const props = fiber.memoizedProps;
	      for (const id of [props === null || props === void 0 || (_props$trend = props.trend) === null || _props$trend === void 0 ? void 0 : _props$trend.__id, props === null || props === void 0 || (_props$eventSummary = props.eventSummary) === null || _props$eventSummary === void 0 ? void 0 : _props$eventSummary.__id, props === null || props === void 0 || (_props$item = props.item) === null || _props$item === void 0 ? void 0 : _props$item.__id]) {
	        var _props$trend, _props$eventSummary, _props$item, _source, _source2, _record$client_event_;
	        if (!id) continue;
	        source !== null && source !== void 0 ? source : source = getRelaySource(trend);
	        const record = (_source = source) === null || _source === void 0 ? void 0 : _source.get(id);
	        const info = (_source2 = source) === null || _source2 === void 0 ? void 0 : _source2.get(record === null || record === void 0 || (_record$client_event_ = record.client_event_info) === null || _record$client_event_ === void 0 ? void 0 : _record$client_event_.__ref);
	        if (record !== null && record !== void 0 && record.promoted_metadata || [info === null || info === void 0 ? void 0 : info.component, info === null || info === void 0 ? void 0 : info.element].some(e => e === null || e === void 0 ? void 0 : e.startsWith("promoted"))) return true;
	      }
	    }
	  } catch (e) {
	    _logger$6.error("couldn't read the data of a trend", e);
	  }
	  return false;
	}

	/** The row above a translated text: icon, "Translated from …" and the "Show original" button. */
	const TRANSLATED_ROW = "main article div.gap-1:has(> span > svg) > span + span + button";

	/**
	 * Keeps the "Show translation" button of tweets that the user switched back to the original.
	 *
	 * The button for translating by hand is hidden by css. After pressing "Show original" on an
	 * automatically translated tweet, X shows the very same button, which has to stay.
	 * This is remembered even when the option is off, in case it is turned on later.
	 * @option hideTranslateTweetButton
	 */
	function initializeNewUiHideTranslateButton() {
	  document.addEventListener("click", event => {
	    var _closest2, _ref2;
	    (_closest2 = (_ref2 = event.target).closest) === null || _closest2 === void 0 || (_closest2 = _closest2.call(_ref2, TRANSLATED_ROW)) === null || _closest2 === void 0 || _closest2.closest("[data-slot=embedded-tweet-frame], article").setAttribute("data-gt2-show-translate-button", "");
	  }, true);
	}

	/** The kinds of content warnings, in the order of the bits of `showMediaWithContentWarningsSel`. */
	const CONTENT_WARNINGS = ["adult_content", "graphic_violence", "other"];

	/**
	 * Shows media with content warnings, by pressing the "Show" button of the cover once.
	 * The cover is not only a style: the media below it is inert until it is revealed.
	 * Media that needs an age verification has a link instead of the button and stays covered.
	 * When the option (or a kind of warning) is turned off, the media shown by it is covered again.
	 * @option showMediaWithContentWarnings
	 */
	function initializeNewUiMediaWithContentWarnings() {
	  // covers that were handled, so that media hidden again by the user stays hidden
	  let handled = new WeakSet();
	  // the kinds of warnings to show, null when the option is off
	  let selected = null;
	  const isSelected = media => {
	    const score = selected == 7 ? 0 : getContentWarnings(media);
	    return (score & selected) == score;
	  };
	  keepAlive(() => {
	    const current = Settings.get("showMediaWithContentWarnings") ? Settings.get("showMediaWithContentWarningsSel") : null;
	    if (current !== selected) {
	      selected = current;
	      handled = new WeakSet();
	      for (const wrapper of Array.from(document.querySelectorAll("[data-gt2-shown-media]"))) {
	        var _wrapper$lastElementC;
	        if (selected != null && isSelected(wrapper)) {
	          handled.add(wrapper);
	          continue;
	        }
	        wrapper.removeAttribute("data-gt2-shown-media");
	        // shown media has the "Hide" button in the last child instead of the cover
	        if (!wrapper.querySelector(".blur-2xl[inert]") && wrapper.childElementCount > 1) (_wrapper$lastElementC = wrapper.lastElementChild.querySelector("button")) === null || _wrapper$lastElementC === void 0 || _wrapper$lastElementC.click();
	      }
	    }

	    // media tab of profiles: the covers have no button and nothing is inert, so css is enough
	    for (const media of Array.from(document.querySelectorAll("main .blur-2xl:not([inert])"))) {
	      const show = selected != null && isSelected(media);
	      if (media.parentElement.hasAttribute("data-gt2-show-media") != show) media.parentElement.toggleAttribute("data-gt2-show-media", show);
	    }
	    if (selected == null) return;

	    // wrapper > (div > blurred media) + (cover with the button)
	    for (const media of Array.from(document.querySelectorAll(":is(main, [role=dialog]) .blur-2xl[inert]"))) {
	      var _media$parentElement$;
	      const wrapper = media.parentElement.parentElement;
	      const button = (_media$parentElement$ = media.parentElement.nextElementSibling) === null || _media$parentElement$ === void 0 ? void 0 : _media$parentElement$.querySelector("button");
	      // before hydration, clicks have no effect
	      if (!button || handled.has(wrapper) || !getFiber(button)) continue;
	      handled.add(wrapper);
	      if (!isSelected(media)) continue;
	      wrapper.setAttribute("data-gt2-shown-media", "");
	      button.click();
	      _logger$6.debug("showed media with a content warning");
	    }
	  });
	}

	/**
	 * Gets the content warnings of the media of a tweet, as a bit mask (see `CONTENT_WARNINGS`).
	 * @param media an element in the media of the tweet
	 */
	function getContentWarnings(media) {
	  try {
	    var _tweet$media_entities, _tweet$media_entities2;
	    const source = getRelaySource(media);
	    let fiber = getFiber(media);
	    while (fiber && !((_fiber$memoizedProps2 = fiber.memoizedProps) !== null && _fiber$memoizedProps2 !== void 0 && (_fiber$memoizedProps2 = _fiber$memoizedProps2.tweet) !== null && _fiber$memoizedProps2 !== void 0 && _fiber$memoizedProps2.__id)) {
	      var _fiber$memoizedProps2;
	      fiber = fiber.return;
	    }
	    const tweet = fiber && (source === null || source === void 0 ? void 0 : source.get(fiber.memoizedProps.tweet.__id));
	    const mediaIds = Array.from((_tweet$media_entities = tweet === null || tweet === void 0 || (_tweet$media_entities2 = tweet.media_entities2) === null || _tweet$media_entities2 === void 0 ? void 0 : _tweet$media_entities2.__refs) !== null && _tweet$media_entities !== void 0 ? _tweet$media_entities : []);
	    let score = 0;
	    for (const id of mediaIds) {
	      var _source$get;
	      const warning = source.get((_source$get = source.get(id)) === null || _source$get === void 0 || (_source$get = _source$get.sensitive_media_warning) === null || _source$get === void 0 ? void 0 : _source$get.__ref);
	      CONTENT_WARNINGS.forEach((name, i) => {
	        if (warning !== null && warning !== void 0 && warning[name]) score |= 1 << i;
	      });
	    }
	    // x.com calls media without a specific warning "sensitive content", too
	    return score || 1 << CONTENT_WARNINGS.indexOf("other");
	  } catch (e) {
	    _logger$6.error("couldn't read the content warnings", e);
	    return 7;
	  }
	}

	/**
	 * Replaces t.co links with the urls they point to.
	 *
	 * Links in the tweet text carry the full url in their title. Link cards do not,
	 * nor do some tweet texts and profile bios, so their urls are read from the app's
	 * Relay store, which holds the url entities of the loaded data. No requests are made.
	 * When the option is turned off, the t.co links are put back.
	 * @option expandTcoShortlinks
	 */
	function initializeNewUiTcoExpansion() {
	  const urls = new Map();
	  const expanded = new WeakMap();
	  let lastRead = 0;
	  keepAlive(() => {
	    if (!Settings.get("expandTcoShortlinks")) {
	      for (const anchor of Array.from(document.querySelectorAll("a[data-gt2-expanded]"))) {
	        const link = expanded.get(anchor);
	        // the app may have reused the element for another link
	        if (link && anchor.getAttribute("href") == link.to) anchor.setAttribute("href", link.from);
	        anchor.removeAttribute("data-gt2-expanded");
	      }
	      return;
	    }
	    const anchors = document.querySelectorAll("a[href^=\"https://t.co/\"]");
	    if (!anchors.length) return;
	    for (const anchor of Array.from(anchors)) {
	      const tcoUrl = anchor.getAttribute("href").split("?")[0];
	      let url = /^https?:\/\//.test(anchor.title) ? anchor.title : urls.get(tcoUrl);

	      // read the store again for links of newly loaded tweets, at most once a second
	      if (!url && Date.now() - lastRead > 1000) {
	        lastRead = Date.now();
	        readUrlEntities(anchor, urls);
	        url = urls.get(tcoUrl);
	      }
	      if (!url) continue;
	      _logger$6.debug("expanded", tcoUrl, "to", url);
	      expanded.set(anchor, {
	        from: anchor.getAttribute("href"),
	        to: url
	      });
	      anchor.setAttribute("data-gt2-expanded", "");
	      anchor.setAttribute("href", url);
	    }
	  });
	}
	let _relayEnvironment = null;

	/**
	 * Gets the data the app has loaded (the record source of its Relay store).
	 * @param element any element rendered by the app, used to find the store
	 */
	function getRelaySource(element) {
	  if (!_relayEnvironment) {
	    for (let fiber = getFiber(element); fiber && !_relayEnvironment; fiber = fiber.return) {
	      var _fiber$memoizedProps3, _value$environment;
	      const value = (_fiber$memoizedProps3 = fiber.memoizedProps) === null || _fiber$memoizedProps3 === void 0 ? void 0 : _fiber$memoizedProps3.value;
	      // the context of react-relay ({ environment, getEnvironmentForActor })
	      if (value && typeof value == "object" && "getEnvironmentForActor" in value && typeof ((_value$environment = value.environment) === null || _value$environment === void 0 ? void 0 : _value$environment.getStore) == "function") _relayEnvironment = value.environment;
	    }
	    if (!_relayEnvironment) {
	      _logger$6.debug("relay environment not found");
	      return null;
	    }
	  }
	  return _relayEnvironment.getStore().getSource();
	}

	/**
	 * Collects the url entities (t.co url → full url) from the app's Relay store.
	 * @param element any element rendered by the app, used to find the store
	 * @param urls the map to fill
	 */
	function readUrlEntities(element, urls) {
	  try {
	    const source = getRelaySource(element);
	    if (!source) return;

	    // url entities of tweets, link cards (entity_set) and profile bios
	    for (const id of Array.from(source.getRecordIDs())) {
	      if (!id.includes(":url")) continue;
	      const record = source.get(id);
	      if (typeof (record === null || record === void 0 ? void 0 : record.url) == "string" && typeof (record === null || record === void 0 ? void 0 : record.expanded_url) == "string") urls.set(record.url, record.expanded_url);
	    }
	  } catch (e) {
	    _logger$6.error("couldn't read the url entities", e);
	  }
	}

	const _logger$5 = new Logger("new-ui", "profile");

	/** How long to wait for the tabs of a profile. */
	const TABS_TIMEOUT = 8000;

	/**
	 * Opens the media tab when a profile page is visited.
	 * The other tabs stay reachable: it runs again only after leaving the profile,
	 * and not when coming back with the back button.
	 * @option profileMediaRedirect
	 */
	function initializeNewUiProfileMediaRedirect() {
	  let lastProfile = null;
	  let stop = null;
	  onNewUiLocationChange((pathname, traversed) => {
	    var _stop;
	    (_stop = stop) === null || _stop === void 0 || _stop();
	    stop = null;

	    // dialogs and photos open over the profile
	    const [name, tab] = pathname.split("/").filter(p => p.length > 0);
	    if (["compose", "settings"].includes(name) || ["photo", "header_photo"].includes(tab)) return;
	    const profile = getPageType(pathname) == "profile" ? name.toLowerCase() : null;
	    const isNewVisit = profile != null && profile != lastProfile && !traversed;
	    lastProfile = profile;
	    if (!isNewVisit || tab || !Settings.get("profileMediaRedirect")) return;

	    // the tabs may appear later, and clicks have no effect before hydration
	    let lastClick = 0;
	    const trySwitch = () => {
	      const mediaTab = findMediaTab();
	      // pressing the selected tab opens its menu (photos, videos, ...)
	      if (!mediaTab || mediaTab.getAttribute("aria-selected") == "true" || Date.now() - lastClick < 1000) return;
	      lastClick = Date.now();
	      mediaTab.click();
	      _logger$5.debug("redirected to the media tab");
	    };
	    const observer = new MutationObserver(trySwitch);
	    observer.observe(document.documentElement, {
	      childList: true,
	      subtree: true
	    });
	    const timeout = setTimeout(() => {
	      var _stop2;
	      return (_stop2 = stop) === null || _stop2 === void 0 ? void 0 : _stop2();
	    }, TABS_TIMEOUT);
	    stop = () => {
	      observer.disconnect();
	      clearTimeout(timeout);
	    };
	    trySwitch();
	  });
	}

	/**
	 * Finds the media tab of a profile. It is a button without a url, and its text depends on the
	 * language, so it is recognized by the value of React's tab component.
	 */
	function findMediaTab() {
	  return Array.from(document.querySelectorAll("main [role=tab]")).find(tab => {
	    for (let fiber = getFiber(tab); fiber; fiber = fiber.return) {
	      var _fiber$memoizedProps, _fiber$memoizedProps2;
	      if (((_fiber$memoizedProps = fiber.memoizedProps) === null || _fiber$memoizedProps === void 0 ? void 0 : _fiber$memoizedProps.role) == "tablist") return false;
	      if (typeof ((_fiber$memoizedProps2 = fiber.memoizedProps) === null || _fiber$memoizedProps2 === void 0 ? void 0 : _fiber$memoizedProps2.value) == "string") return fiber.memoizedProps.value == "media";
	    }
	    return false;
	  });
	}

	var es_string_split = {};

	var aConstructor;
	var hasRequiredAConstructor;

	function requireAConstructor () {
		if (hasRequiredAConstructor) return aConstructor;
		hasRequiredAConstructor = 1;
		var isConstructor = requireIsConstructor();
		var tryToString = requireTryToString();

		var $TypeError = TypeError;

		// `Assert: IsConstructor(argument) is true`
		aConstructor = function (argument) {
		  if (isConstructor(argument)) return argument;
		  throw new $TypeError(tryToString(argument) + ' is not a constructor');
		};
		return aConstructor;
	}

	var speciesConstructor;
	var hasRequiredSpeciesConstructor;

	function requireSpeciesConstructor () {
		if (hasRequiredSpeciesConstructor) return speciesConstructor;
		hasRequiredSpeciesConstructor = 1;
		var anObject = requireAnObject();
		var aConstructor = requireAConstructor();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var wellKnownSymbol = requireWellKnownSymbol();

		var SPECIES = wellKnownSymbol('species');

		// `SpeciesConstructor` abstract operation
		// https://tc39.es/ecma262/#sec-speciesconstructor
		speciesConstructor = function (O, defaultConstructor) {
		  var C = anObject(O).constructor;
		  var S;
		  return C === undefined || isNullOrUndefined(S = anObject(C)[SPECIES]) ? defaultConstructor : aConstructor(S);
		};
		return speciesConstructor;
	}

	var hasRequiredEs_string_split;

	function requireEs_string_split () {
		if (hasRequiredEs_string_split) return es_string_split;
		hasRequiredEs_string_split = 1;
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var fixRegExpWellKnownSymbolLogic = requireFixRegexpWellKnownSymbolLogic();
		var anObject = requireAnObject();
		var isObject = requireIsObject();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var speciesConstructor = requireSpeciesConstructor();
		var advanceStringIndex = requireAdvanceStringIndex();
		var toLength = requireToLength();
		var toString = requireToString();
		var getMethod = requireGetMethod();
		var regExpExec = requireRegexpExecAbstract();
		var stickyHelpers = requireRegexpStickyHelpers();
		var fails = requireFails();

		var UNSUPPORTED_Y = stickyHelpers.UNSUPPORTED_Y;
		var MAX_UINT32 = 0xFFFFFFFF;
		var min = Math.min;
		var push = uncurryThis([].push);
		var stringSlice = uncurryThis(''.slice);

		// Chrome 51 has a buggy "split" implementation when RegExp#exec !== nativeExec
		// Weex JS has frozen built-in prototypes, so use try / catch wrapper
		var SPLIT_WORKS_WITH_OVERWRITTEN_EXEC = !fails(function () {
		  // eslint-disable-next-line regexp/no-empty-group -- required for testing
		  var re = /(?:)/;
		  var originalExec = re.exec;
		  re.exec = function () { return originalExec.apply(this, arguments); };
		  var result = 'ab'.split(re);
		  return result.length !== 2 || result[0] !== 'a' || result[1] !== 'b';
		});

		var BUGGY = 'abbc'.split(/(b)*/)[1] === 'c' ||
		  // eslint-disable-next-line regexp/no-empty-group -- required for testing
		  'test'.split(/(?:)/, -1).length !== 4 ||
		  'ab'.split(/(?:ab)*/).length !== 2 ||
		  '.'.split(/(.?)(.?)/).length !== 4 ||
		  // eslint-disable-next-line regexp/no-empty-capturing-group, regexp/no-empty-group -- required for testing
		  '.'.split(/()()/).length > 1 ||
		  ''.split(/.?/).length;

		// @@split logic
		fixRegExpWellKnownSymbolLogic('split', function (SPLIT, nativeSplit, maybeCallNative) {
		  var internalSplit = '0'.split(undefined, 0).length ? function (separator, limit) {
		    return separator === undefined && limit === 0 ? [] : call(nativeSplit, this, separator, limit);
		  } : nativeSplit;

		  return [
		    // `String.prototype.split` method
		    // https://tc39.es/ecma262/#sec-string.prototype.split
		    function split(separator, limit) {
		      var O = requireObjectCoercible(this);
		      var splitter = isObject(separator) ? getMethod(separator, SPLIT) : undefined;
		      return splitter
		        ? call(splitter, separator, O, limit)
		        : call(internalSplit, toString(O), separator, limit);
		    },
		    // `RegExp.prototype[@@split]` method
		    // https://tc39.es/ecma262/#sec-regexp.prototype-@@split
		    //
		    // NOTE: This cannot be properly polyfilled in engines that don't support
		    // the 'y' flag.
		    function (string, limit) {
		      var rx = anObject(this);
		      var S = toString(string);

		      if (!BUGGY) {
		        var res = maybeCallNative(internalSplit, rx, S, limit, internalSplit !== nativeSplit);
		        if (res.done) return res.value;
		      }

		      var C = speciesConstructor(rx, RegExp);
		      var unicodeMatching = rx.unicode;
		      var flags = (rx.ignoreCase ? 'i' : '') +
		                  (rx.multiline ? 'm' : '') +
		                  (rx.unicode ? 'u' : '') +
		                  (UNSUPPORTED_Y ? 'g' : 'y');
		      // ^(? + rx + ) is needed, in combination with some S slicing, to
		      // simulate the 'y' flag.
		      var splitter = new C(UNSUPPORTED_Y ? '^(?:' + rx.source + ')' : rx, flags);
		      var lim = limit === undefined ? MAX_UINT32 : limit >>> 0;
		      if (lim === 0) return [];
		      if (S.length === 0) return regExpExec(splitter, S) === null ? [S] : [];
		      var p = 0;
		      var q = 0;
		      var A = [];
		      while (q < S.length) {
		        splitter.lastIndex = UNSUPPORTED_Y ? 0 : q;
		        var z = regExpExec(splitter, UNSUPPORTED_Y ? stringSlice(S, q) : S);
		        var e;
		        if (
		          z === null ||
		          (e = min(toLength(splitter.lastIndex + (UNSUPPORTED_Y ? q : 0)), S.length)) === p
		        ) {
		          q = advanceStringIndex(S, q, unicodeMatching);
		        } else {
		          push(A, stringSlice(S, p, q));
		          if (A.length === lim) return A;
		          for (var i = 1; i <= z.length - 1; i++) {
		            push(A, z[i]);
		            if (A.length === lim) return A;
		          }
		          q = p = e;
		        }
		      }
		      push(A, stringSlice(S, p));
		      return A;
		    }
		  ];
		}, BUGGY || !SPLIT_WORKS_WITH_OVERWRITTEN_EXEC, UNSUPPORTED_Y);
		return es_string_split;
	}

	requireEs_string_split();

	var web_domException_constructor = {};

	var getBuiltInNodeModule;
	var hasRequiredGetBuiltInNodeModule;

	function requireGetBuiltInNodeModule () {
		if (hasRequiredGetBuiltInNodeModule) return getBuiltInNodeModule;
		hasRequiredGetBuiltInNodeModule = 1;
		var globalThis = requireGlobalThis();
		var IS_NODE = requireEnvironmentIsNode();

		getBuiltInNodeModule = function (name) {
		  if (IS_NODE) {
		    try {
		      return globalThis.process.getBuiltinModule(name);
		    } catch (error) { /* empty */ }
		    try {
		      // eslint-disable-next-line no-new-func -- safe
		      return Function('return require("' + name + '")')();
		    } catch (error) { /* empty */ }
		  }
		};
		return getBuiltInNodeModule;
	}

	var normalizeStringArgument;
	var hasRequiredNormalizeStringArgument;

	function requireNormalizeStringArgument () {
		if (hasRequiredNormalizeStringArgument) return normalizeStringArgument;
		hasRequiredNormalizeStringArgument = 1;
		var toString = requireToString();

		normalizeStringArgument = function (argument, $default) {
		  return argument === undefined ? arguments.length < 2 ? '' : $default : toString(argument);
		};
		return normalizeStringArgument;
	}

	var errorToString;
	var hasRequiredErrorToString;

	function requireErrorToString () {
		if (hasRequiredErrorToString) return errorToString;
		hasRequiredErrorToString = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();
		var anObject = requireAnObject();
		var normalizeStringArgument = requireNormalizeStringArgument();

		var nativeErrorToString = Error.prototype.toString;

		var INCORRECT_TO_STRING = fails(function () {
		  if (DESCRIPTORS) {
		    // Chrome 32- incorrectly call accessor
		    // eslint-disable-next-line es/no-object-create, es/no-object-defineproperty -- safe
		    var object = Object.create(Object.defineProperty({}, 'name', { get: function () {
		      return this === object;
		    } }));
		    if (nativeErrorToString.call(object) !== 'true') return true;
		  }
		  // FF10- does not properly handle non-strings
		  return nativeErrorToString.call({ message: 1, name: 2 }) !== '2: 1'
		    // IE8 does not properly handle defaults
		    || nativeErrorToString.call({}) !== 'Error';
		});

		errorToString = INCORRECT_TO_STRING ? function toString() {
		  var O = anObject(this);
		  var name = normalizeStringArgument(O.name, 'Error');
		  var message = normalizeStringArgument(O.message);
		  return !name ? message : !message ? name : name + ': ' + message;
		} : nativeErrorToString;
		return errorToString;
	}

	var domExceptionConstants;
	var hasRequiredDomExceptionConstants;

	function requireDomExceptionConstants () {
		if (hasRequiredDomExceptionConstants) return domExceptionConstants;
		hasRequiredDomExceptionConstants = 1;
		domExceptionConstants = {
		  IndexSizeError: { s: 'INDEX_SIZE_ERR', c: 1, m: 1 },
		  DOMStringSizeError: { s: 'DOMSTRING_SIZE_ERR', c: 2, m: 0 },
		  HierarchyRequestError: { s: 'HIERARCHY_REQUEST_ERR', c: 3, m: 1 },
		  WrongDocumentError: { s: 'WRONG_DOCUMENT_ERR', c: 4, m: 1 },
		  InvalidCharacterError: { s: 'INVALID_CHARACTER_ERR', c: 5, m: 1 },
		  NoDataAllowedError: { s: 'NO_DATA_ALLOWED_ERR', c: 6, m: 0 },
		  NoModificationAllowedError: { s: 'NO_MODIFICATION_ALLOWED_ERR', c: 7, m: 1 },
		  NotFoundError: { s: 'NOT_FOUND_ERR', c: 8, m: 1 },
		  NotSupportedError: { s: 'NOT_SUPPORTED_ERR', c: 9, m: 1 },
		  InUseAttributeError: { s: 'INUSE_ATTRIBUTE_ERR', c: 10, m: 1 },
		  InvalidStateError: { s: 'INVALID_STATE_ERR', c: 11, m: 1 },
		  SyntaxError: { s: 'SYNTAX_ERR', c: 12, m: 1 },
		  InvalidModificationError: { s: 'INVALID_MODIFICATION_ERR', c: 13, m: 1 },
		  NamespaceError: { s: 'NAMESPACE_ERR', c: 14, m: 1 },
		  InvalidAccessError: { s: 'INVALID_ACCESS_ERR', c: 15, m: 1 },
		  ValidationError: { s: 'VALIDATION_ERR', c: 16, m: 0 },
		  TypeMismatchError: { s: 'TYPE_MISMATCH_ERR', c: 17, m: 1 },
		  SecurityError: { s: 'SECURITY_ERR', c: 18, m: 1 },
		  NetworkError: { s: 'NETWORK_ERR', c: 19, m: 1 },
		  AbortError: { s: 'ABORT_ERR', c: 20, m: 1 },
		  URLMismatchError: { s: 'URL_MISMATCH_ERR', c: 21, m: 1 },
		  QuotaExceededError: { s: 'QUOTA_EXCEEDED_ERR', c: 22, m: 1 },
		  TimeoutError: { s: 'TIMEOUT_ERR', c: 23, m: 1 },
		  InvalidNodeTypeError: { s: 'INVALID_NODE_TYPE_ERR', c: 24, m: 1 },
		  DataCloneError: { s: 'DATA_CLONE_ERR', c: 25, m: 1 }
		};
		return domExceptionConstants;
	}

	var errorStackClear;
	var hasRequiredErrorStackClear;

	function requireErrorStackClear () {
		if (hasRequiredErrorStackClear) return errorStackClear;
		hasRequiredErrorStackClear = 1;
		var uncurryThis = requireFunctionUncurryThis();

		var $Error = Error;
		var replace = uncurryThis(''.replace);

		var TEST = (function (arg) { return String(new $Error(arg).stack); })('zxcasd');
		// eslint-disable-next-line redos/no-vulnerable, sonarjs/slow-regex -- safe
		var V8_OR_CHAKRA_STACK_ENTRY = /\n\s*at [^:]*:[^\n]*/;
		var IS_V8_OR_CHAKRA_STACK = V8_OR_CHAKRA_STACK_ENTRY.test(TEST);

		errorStackClear = function (stack, dropEntries) {
		  if (IS_V8_OR_CHAKRA_STACK && typeof stack == 'string' && !$Error.prepareStackTrace) {
		    while (dropEntries--) stack = replace(stack, V8_OR_CHAKRA_STACK_ENTRY, '');
		  } return stack;
		};
		return errorStackClear;
	}

	var hasRequiredWeb_domException_constructor;

	function requireWeb_domException_constructor () {
		if (hasRequiredWeb_domException_constructor) return web_domException_constructor;
		hasRequiredWeb_domException_constructor = 1;
		var $ = require_export();
		var getBuiltIn = requireGetBuiltIn();
		var getBuiltInNodeModule = requireGetBuiltInNodeModule();
		var fails = requireFails();
		var create = requireObjectCreate();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var defineProperty = requireObjectDefineProperty().f;
		var defineBuiltIn = requireDefineBuiltIn();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var hasOwn = requireHasOwnProperty();
		var anInstance = requireAnInstance();
		var anObject = requireAnObject();
		var errorToString = requireErrorToString();
		var normalizeStringArgument = requireNormalizeStringArgument();
		var DOMExceptionConstants = requireDomExceptionConstants();
		var clearErrorStack = requireErrorStackClear();
		var InternalStateModule = requireInternalState();
		var DESCRIPTORS = requireDescriptors();
		var IS_PURE = requireIsPure();

		var DOM_EXCEPTION = 'DOMException';
		var DATA_CLONE_ERR = 'DATA_CLONE_ERR';
		var Error = getBuiltIn('Error');
		// NodeJS < 17.0 does not expose `DOMException` to global
		var NativeDOMException = getBuiltIn(DOM_EXCEPTION) || (function () {
		  try {
		    // NodeJS < 15.0 does not expose `MessageChannel` to global
		    var MessageChannel = getBuiltIn('MessageChannel') || getBuiltInNodeModule('worker_threads').MessageChannel;
		    // eslint-disable-next-line es/no-weak-map, unicorn/require-post-message-target-origin -- safe
		    new MessageChannel().port1.postMessage(new WeakMap());
		  } catch (error) {
		    if (error.name === DATA_CLONE_ERR && error.code === 25) return error.constructor;
		  }
		})();
		var NativeDOMExceptionPrototype = NativeDOMException && NativeDOMException.prototype;
		var ErrorPrototype = Error.prototype;
		var setInternalState = InternalStateModule.set;
		var getInternalState = InternalStateModule.getterFor(DOM_EXCEPTION);
		var HAS_STACK = 'stack' in new Error(DOM_EXCEPTION);

		var codeFor = function (name) {
		  return hasOwn(DOMExceptionConstants, name) && DOMExceptionConstants[name].m ? DOMExceptionConstants[name].c : 0;
		};

		var $DOMException = function DOMException() {
		  anInstance(this, DOMExceptionPrototype);
		  var argumentsLength = arguments.length;
		  var message = normalizeStringArgument(argumentsLength < 1 ? undefined : arguments[0]);
		  var name = normalizeStringArgument(argumentsLength < 2 ? undefined : arguments[1], 'Error');
		  var code = codeFor(name);
		  setInternalState(this, {
		    type: DOM_EXCEPTION,
		    name: name,
		    message: message,
		    code: code
		  });
		  if (!DESCRIPTORS) {
		    this.name = name;
		    this.message = message;
		    this.code = code;
		  }
		  if (HAS_STACK) {
		    var error = new Error(message);
		    error.name = DOM_EXCEPTION;
		    defineProperty(this, 'stack', createPropertyDescriptor(1, clearErrorStack(error.stack, 1)));
		  }
		};

		var DOMExceptionPrototype = $DOMException.prototype = create(ErrorPrototype);

		var createGetterDescriptor = function (get) {
		  return { enumerable: true, configurable: true, get: get };
		};

		var getterFor = function (key) {
		  return createGetterDescriptor(function () {
		    return getInternalState(this)[key];
		  });
		};

		if (DESCRIPTORS) {
		  // `DOMException.prototype.code` getter
		  defineBuiltInAccessor(DOMExceptionPrototype, 'code', getterFor('code'));
		  // `DOMException.prototype.message` getter
		  defineBuiltInAccessor(DOMExceptionPrototype, 'message', getterFor('message'));
		  // `DOMException.prototype.name` getter
		  defineBuiltInAccessor(DOMExceptionPrototype, 'name', getterFor('name'));
		}

		defineProperty(DOMExceptionPrototype, 'constructor', createPropertyDescriptor(1, $DOMException));

		// FF36- DOMException is a function, but can't be constructed
		var INCORRECT_CONSTRUCTOR = fails(function () {
		  return !(new NativeDOMException() instanceof Error);
		});

		// Safari 10.1 / Chrome 32- / IE8- DOMException.prototype.toString bugs
		var INCORRECT_TO_STRING = INCORRECT_CONSTRUCTOR || fails(function () {
		  return ErrorPrototype.toString !== errorToString || String(new NativeDOMException(1, 2)) !== '2: 1';
		});

		// Deno 1.6.3- DOMException.prototype.code just missed
		var INCORRECT_CODE = INCORRECT_CONSTRUCTOR || fails(function () {
		  return new NativeDOMException(1, 'DataCloneError').code !== 25;
		});

		// Deno 1.6.3- DOMException constants just missed
		var MISSED_CONSTANTS = INCORRECT_CONSTRUCTOR
		  || NativeDOMException[DATA_CLONE_ERR] !== 25
		  || NativeDOMExceptionPrototype[DATA_CLONE_ERR] !== 25;

		var FORCED_CONSTRUCTOR = IS_PURE ? INCORRECT_TO_STRING || INCORRECT_CODE || MISSED_CONSTANTS : INCORRECT_CONSTRUCTOR;

		// `DOMException` constructor
		// https://webidl.spec.whatwg.org/#idl-DOMException
		$({ global: true, constructor: true, forced: FORCED_CONSTRUCTOR }, {
		  DOMException: FORCED_CONSTRUCTOR ? $DOMException : NativeDOMException
		});

		var PolyfilledDOMException = getBuiltIn(DOM_EXCEPTION);
		var PolyfilledDOMExceptionPrototype = PolyfilledDOMException.prototype;

		if (INCORRECT_TO_STRING && (IS_PURE || NativeDOMException === PolyfilledDOMException)) {
		  defineBuiltIn(PolyfilledDOMExceptionPrototype, 'toString', errorToString);
		}

		if (INCORRECT_CODE && DESCRIPTORS && NativeDOMException === PolyfilledDOMException) {
		  defineBuiltInAccessor(PolyfilledDOMExceptionPrototype, 'code', createGetterDescriptor(function () {
		    return codeFor(anObject(this).name);
		  }));
		}

		// `DOMException` constants
		for (var key in DOMExceptionConstants) if (hasOwn(DOMExceptionConstants, key)) {
		  var constant = DOMExceptionConstants[key];
		  var constantName = constant.s;
		  var descriptor = createPropertyDescriptor(6, constant.c);
		  if (!hasOwn(PolyfilledDOMException, constantName)) {
		    defineProperty(PolyfilledDOMException, constantName, descriptor);
		  }
		  if (!hasOwn(PolyfilledDOMExceptionPrototype, constantName)) {
		    defineProperty(PolyfilledDOMExceptionPrototype, constantName, descriptor);
		  }
		}
		return web_domException_constructor;
	}

	requireWeb_domException_constructor();

	var web_domException_stack = {};

	var hasRequiredWeb_domException_stack;

	function requireWeb_domException_stack () {
		if (hasRequiredWeb_domException_stack) return web_domException_stack;
		hasRequiredWeb_domException_stack = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var getBuiltIn = requireGetBuiltIn();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var defineProperty = requireObjectDefineProperty().f;
		var hasOwn = requireHasOwnProperty();
		var anInstance = requireAnInstance();
		var inheritIfRequired = requireInheritIfRequired();
		var normalizeStringArgument = requireNormalizeStringArgument();
		var DOMExceptionConstants = requireDomExceptionConstants();
		var clearErrorStack = requireErrorStackClear();
		var DESCRIPTORS = requireDescriptors();
		var IS_PURE = requireIsPure();

		var DOM_EXCEPTION = 'DOMException';
		var Error = getBuiltIn('Error');
		var NativeDOMException = getBuiltIn(DOM_EXCEPTION);

		var $DOMException = function DOMException() {
		  anInstance(this, DOMExceptionPrototype);
		  var argumentsLength = arguments.length;
		  var message = normalizeStringArgument(argumentsLength < 1 ? undefined : arguments[0]);
		  var name = normalizeStringArgument(argumentsLength < 2 ? undefined : arguments[1], 'Error');
		  var that = new NativeDOMException(message, name);
		  var error = new Error(message);
		  error.name = DOM_EXCEPTION;
		  defineProperty(that, 'stack', createPropertyDescriptor(1, clearErrorStack(error.stack, 1)));
		  inheritIfRequired(that, this, $DOMException);
		  return that;
		};

		var DOMExceptionPrototype = $DOMException.prototype = NativeDOMException.prototype;

		var ERROR_HAS_STACK = 'stack' in new Error(DOM_EXCEPTION);
		var DOM_EXCEPTION_HAS_STACK = 'stack' in new NativeDOMException(1, 2);

		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var descriptor = NativeDOMException && DESCRIPTORS && Object.getOwnPropertyDescriptor(globalThis, DOM_EXCEPTION);

		// Bun ~ 0.1.1 DOMException have incorrect descriptor and we can't redefine it
		// https://github.com/Jarred-Sumner/bun/issues/399
		var BUGGY_DESCRIPTOR = !!descriptor && !(descriptor.writable && descriptor.configurable);

		var FORCED_CONSTRUCTOR = ERROR_HAS_STACK && !BUGGY_DESCRIPTOR && !DOM_EXCEPTION_HAS_STACK;

		// `DOMException` constructor patch for `.stack` where it's required
		// https://webidl.spec.whatwg.org/#es-DOMException-specialness
		$({ global: true, constructor: true, forced: IS_PURE || FORCED_CONSTRUCTOR }, { // TODO: fix export logic
		  DOMException: FORCED_CONSTRUCTOR ? $DOMException : NativeDOMException
		});

		var PolyfilledDOMException = getBuiltIn(DOM_EXCEPTION);
		var PolyfilledDOMExceptionPrototype = PolyfilledDOMException.prototype;

		if (PolyfilledDOMExceptionPrototype.constructor !== PolyfilledDOMException) {
		  if (!IS_PURE) {
		    defineProperty(PolyfilledDOMExceptionPrototype, 'constructor', createPropertyDescriptor(1, PolyfilledDOMException));
		  }

		  for (var key in DOMExceptionConstants) if (hasOwn(DOMExceptionConstants, key)) {
		    var constant = DOMExceptionConstants[key];
		    var constantName = constant.s;
		    if (!hasOwn(PolyfilledDOMException, constantName)) {
		      defineProperty(PolyfilledDOMException, constantName, createPropertyDescriptor(6, constant.c));
		    }
		  }
		}
		return web_domException_stack;
	}

	requireWeb_domException_stack();

	var web_domException_toStringTag = {};

	var hasRequiredWeb_domException_toStringTag;

	function requireWeb_domException_toStringTag () {
		if (hasRequiredWeb_domException_toStringTag) return web_domException_toStringTag;
		hasRequiredWeb_domException_toStringTag = 1;
		var getBuiltIn = requireGetBuiltIn();
		var setToStringTag = requireSetToStringTag();

		var DOM_EXCEPTION = 'DOMException';

		// `DOMException.prototype[@@toStringTag]` property
		setToStringTag(getBuiltIn(DOM_EXCEPTION), DOM_EXCEPTION);
		return web_domException_toStringTag;
	}

	requireWeb_domException_toStringTag();

	const _logger$4 = new Logger("new-ui", "translation");

	/** The text of a tweet. A text translated by X has no `lang` attribute. */
	const TWEET_TEXT = "main article div[lang]";

	/** X's own row above the text: icon + "Show translation", or "Translated from …" + "Show original". */
	const X_TRANSLATION_ROW = "div.gap-1:has(> span:first-child > svg):has(> button)";

	/** Language codes of X for texts without a language (only links, emojis, hashtags, …). */
	const NO_LANGUAGE = /^(und|zxx|art|q[a-z]{2})$/;

	/** The tweet the current page is about. X adds its own button to it. */
	let _focusedTweetId = null;

	/**
	 * Adds a "Translate Tweet" button below tweets in other languages than the display language,
	 * like on the classic UI. X only has one on the page of a tweet.
	 *
	 * Tweets that X translates automatically (or offers to translate) are left alone.
	 * The buttons are always added and hidden by css, so that the option has an effect right away.
	 * @option hideTranslateTweetButton
	 */
	function initializeNewUiTranslation() {
	  onNewUiLocationChange(pathname => {
	    var _pathname$match$, _pathname$match;
	    // dialogs open over the page of the tweet
	    if (!["compose", "settings"].includes(getPageType(pathname))) _focusedTweetId = (_pathname$match$ = (_pathname$match = pathname.match(/\/status\/(\d+)/)) === null || _pathname$match === void 0 ? void 0 : _pathname$match[1]) !== null && _pathname$match$ !== void 0 ? _pathname$match$ : null;
	  });
	  keepAlive(() => {
	    // the app may render <html> again, which drops the inline style
	    setTranslateTweetLabel();
	    for (const text of Array.from(document.querySelectorAll(TWEET_TEXT))) {
	      var _text$previousElement;
	      const next = text.nextElementSibling;
	      const existing = next !== null && next !== void 0 && next.classList.contains("gt2-translation") ? next : null;
	      if (!isForeign(text.lang) || (_text$previousElement = text.previousElementSibling) !== null && _text$previousElement !== void 0 && _text$previousElement.querySelector(X_TRANSLATION_ROW)) {
	        existing === null || existing === void 0 || existing.remove();
	        continue;
	      }
	      if (existing) continue;
	      const tweetId = getTweetId(text);
	      if (tweetId && tweetId != _focusedTweetId) addTranslateButton(text, tweetId);
	    }

	    // X translated the tweet in the meantime
	    document.querySelectorAll(".gt2-translation").forEach(e => {
	      var _e$previousElementSib;
	      if (!((_e$previousElementSib = e.previousElementSibling) !== null && _e$previousElementSib !== void 0 && _e$previousElementSib.hasAttribute("lang"))) e.remove();
	    });
	  });
	}
	function isForeign(language) {
	  return !NO_LANGUAGE.test(language) && language.split("-")[0] != getLanguage().split("-")[0];
	}

	/**
	 * Gets the id of the tweet (or quoted tweet) an element belongs to, null if there is none.
	 */
	function getTweetId(element) {
	  for (let fiber = getFiber(element); fiber; fiber = fiber.return) {
	    var _fiber$memoizedProps;
	    const id = (_fiber$memoizedProps = fiber.memoizedProps) === null || _fiber$memoizedProps === void 0 || (_fiber$memoizedProps = _fiber$memoizedProps.tweet) === null || _fiber$memoizedProps === void 0 ? void 0 : _fiber$memoizedProps.__id;
	    if (typeof id != "string") continue;
	    try {
	      var _atob$match$, _atob$match;
	      // global id: base64 of "Tweet:<id>"
	      return (_atob$match$ = (_atob$match = atob(id).match(/^Tweet:(\d+)$/)) === null || _atob$match === void 0 ? void 0 : _atob$match[1]) !== null && _atob$match$ !== void 0 ? _atob$match$ : null;
	    } catch (_unused) {
	      return null;
	    }
	  }
	  return null;
	}

	/**
	 * Adds the "Translate Tweet" button below the text of a tweet.
	 * @param text the element of the text
	 * @param tweetId the id of the tweet
	 */
	function addTranslateButton(text, tweetId) {
	  const container = document.createElement("div");
	  container.className = "gt2-translation";
	  const button = document.createElement("button");
	  button.type = "button";
	  button.className = "gt2-translate-tweet";
	  button.textContent = getLocalizedString("translateTweet");
	  container.append(button);
	  const sourceLanguage = text.lang;
	  let translation = null;
	  let requested = false;
	  const show = translated => {
	    var _translation;
	    button.hidden = translated;
	    // hides the original text (css)
	    container.toggleAttribute("data-gt2-translated", translated);
	    (_translation = translation) === null || _translation === void 0 || _translation.forEach(e => e.hidden = !translated);
	  };
	  container.addEventListener("click", event => {
	    // a click on the tweet would open it
	    event.stopPropagation();
	    const target = event.target;
	    const link = target.closest("a");
	    if (link) {
	      // the app only handles its own links, so use the one of the original text
	      const original = Array.from(text.querySelectorAll("a")).find(a => a.getAttribute("href") == link.getAttribute("href"));
	      if (original && !link.target && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
	        event.preventDefault();
	        original.click();
	      }
	    } else if (target.closest(".gt2-show-original")) {
	      show(false);
	    } else if (target == button) {
	      if (translation) show(true);else if (!requested) {
	        requested = true;
	        button.classList.add("gt2-loading");
	        _logger$4.debug("translating tweet", tweetId);
	        getTweetTranslation(tweetId, response => {
	          requested = false;
	          button.classList.remove("gt2-loading");
	          const result = response === null || response === void 0 ? void 0 : response.result;
	          const elements = createTranslation(removeHiddenUrls(result === null || result === void 0 ? void 0 : result.text, result === null || result === void 0 ? void 0 : result.entities, text), result === null || result === void 0 ? void 0 : result.entities, sourceLanguage);
	          // after an error, the next click tries again
	          container.querySelectorAll(".gt2-translated-tweet-info, .gt2-translated-tweet").forEach(e => e.remove());
	          container.append(...elements);
	          if (result !== null && result !== void 0 && result.text) {
	            translation = elements;
	            show(true);
	          }
	        });
	      }
	    }
	  });
	  text.after(container);
	}

	/**
	 * Removes the links at the end that X does not show in the original text (link cards and media).
	 * @param translation the translated text
	 * @param entities the entities of the translated text
	 * @param original the element of the original text
	 */
	function removeHiddenUrls(translation, entities, original) {
	  let match;
	  while (match = (_translation2 = translation) === null || _translation2 === void 0 ? void 0 : _translation2.match(/\s*(https:\/\/t\.co\/\w+)\s*$/)) {
	    var _translation2, _entities$urls;
	    const shown = entities === null || entities === void 0 || (_entities$urls = entities.urls) === null || _entities$urls === void 0 || (_entities$urls = _entities$urls.find(u => u.url == match[1])) === null || _entities$urls === void 0 ? void 0 : _entities$urls.display_url;
	    const rest = translation.slice(0, match.index);
	    if (!rest || shown && original.textContent.includes(shown.replace(/…$/, ""))) break;
	    translation = rest;
	  }
	  return translation;
	}

	/**
	 * Creates the elements of a translation: a line with the source, and the text.
	 * @param text the translated text, empty on error
	 * @param entities the entities of the text
	 * @param sourceLanguage the language code of the tweet
	 */
	function createTranslation(text, entities, sourceLanguage) {
	  const content = document.createElement("div");
	  content.className = "gt2-translated-tweet";
	  if (!text) {
	    content.textContent = "API error translating tweet";
	    return [content];
	  }
	  const template = document.createElement("template");
	  template.innerHTML = getTranslationInfoHtml(getLocalizedReplaceableString("translatedTweetInfo", {
	    lang: getLocalizedLanguageName(sourceLanguage),
	    source: "Grok"
	  })).trim();
	  const info = template.content.firstElementChild;

	  // the text is not trusted, so it is only added as text
	  for (const part of text.split(/(https:\/\/t\.co\/[0-9A-Z_a-z]+|(?<![\/-9A-Z_a-z])[@\uFF20][0-9A-Z_a-z]{1,15}|(?<![&\/-9A-Z_a-z])[#\uFF03](?:[0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u052F\u0531-\u0556\u0559\u0560-\u0588\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088E\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09F4-\u09F9\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71-\u0B77\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BF2\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C78-\u0C7E\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDD\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D63\u0D66-\u0D78\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F33\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u17F0-\u17F9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ACE\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u20D0-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA672\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA827\uA82C\uA830-\uA835\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE6\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC4\uDEFC-\uDF27\uDF30-\uDF54\uDF70-\uDF85\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC52-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0\uDFF1]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF]|\uDB40[\uDD00-\uDDEF])+)/)) {
	    if (/^https:\/\/t\.co\//.test(part)) {
	      var _entities$urls2, _url$display_url, _url$expanded_url;
	      const url = entities === null || entities === void 0 || (_entities$urls2 = entities.urls) === null || _entities$urls2 === void 0 ? void 0 : _entities$urls2.find(u => u.url == part);
	      const link = createLink(part, (_url$display_url = url === null || url === void 0 ? void 0 : url.display_url) !== null && _url$display_url !== void 0 ? _url$display_url : part);
	      link.target = "_blank";
	      link.rel = "noopener noreferrer";
	      // read by the t.co expansion (option expandTcoShortlinks)
	      link.title = (_url$expanded_url = url === null || url === void 0 ? void 0 : url.expanded_url) !== null && _url$expanded_url !== void 0 ? _url$expanded_url : "";
	      content.append(link);
	    } else if (/^[@＠]\w/.test(part)) content.append(createLink("/".concat(part.slice(1)), part));else if (/^[#＃]./.test(part)) content.append(createLink("/hashtag/".concat(encodeURIComponent(part.slice(1))), part));else content.append(part);
	  }
	  return [info, content];
	}
	function createLink(url, text) {
	  const link = document.createElement("a");
	  link.textContent = text;
	  link.href = url;
	  return link;
	}

	var esnext_iterator_flatMap = {};

	var es_iterator_flatMap = {};

	var getIteratorFlattenable;
	var hasRequiredGetIteratorFlattenable;

	function requireGetIteratorFlattenable () {
		if (hasRequiredGetIteratorFlattenable) return getIteratorFlattenable;
		hasRequiredGetIteratorFlattenable = 1;
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var getIteratorMethod = requireGetIteratorMethod();

		getIteratorFlattenable = function (obj, stringHandling) {
		  if (!stringHandling || typeof obj !== 'string') anObject(obj);
		  var method = getIteratorMethod(obj);
		  return getIteratorDirect(anObject(method !== undefined ? call(method, obj) : obj));
		};
		return getIteratorFlattenable;
	}

	var hasRequiredEs_iterator_flatMap;

	function requireEs_iterator_flatMap () {
		if (hasRequiredEs_iterator_flatMap) return es_iterator_flatMap;
		hasRequiredEs_iterator_flatMap = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var anObject = requireAnObject();
		var getIteratorDirect = requireGetIteratorDirect();
		var getIteratorFlattenable = requireGetIteratorFlattenable();
		var createIteratorProxy = requireIteratorCreateProxy();
		var iteratorClose = requireIteratorClose();
		var IS_PURE = requireIsPure();
		var iteratorHelperThrowsOnInvalidIterator = requireIteratorHelperThrowsOnInvalidIterator();
		var iteratorHelperWithoutClosingOnEarlyError = requireIteratorHelperWithoutClosingOnEarlyError();

		var FLAT_MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR = !IS_PURE
		  && !iteratorHelperThrowsOnInvalidIterator('flatMap', function () { /* empty */ });
		var flatMapWithoutClosingOnEarlyError = !IS_PURE && !FLAT_MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR
		  && iteratorHelperWithoutClosingOnEarlyError('flatMap', TypeError);

		var FORCED = IS_PURE || FLAT_MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR || flatMapWithoutClosingOnEarlyError;

		var IteratorProxy = createIteratorProxy(function () {
		  var iterator = this.iterator;
		  var mapper = this.mapper;
		  var result, inner;

		  while (true) {
		    if (inner = this.inner) try {
		      result = anObject(call(inner.next, inner.iterator));
		      if (!result.done) return result.value;
		      this.inner = null;
		    } catch (error) { iteratorClose(iterator, 'throw', error); }

		    result = anObject(call(this.next, iterator));

		    if (this.done = !!result.done) return;

		    try {
		      this.inner = getIteratorFlattenable(mapper(result.value, this.counter++), false);
		    } catch (error) { iteratorClose(iterator, 'throw', error); }
		  }
		});

		// `Iterator.prototype.flatMap` method
		// https://tc39.es/ecma262/#sec-iterator.prototype.flatmap
		$({ target: 'Iterator', proto: true, real: true, forced: FORCED }, {
		  flatMap: function flatMap(mapper) {
		    anObject(this);
		    try {
		      aCallable(mapper);
		    } catch (error) {
		      iteratorClose(this, 'throw', error);
		    }

		    if (flatMapWithoutClosingOnEarlyError) return call(flatMapWithoutClosingOnEarlyError, this, mapper);

		    return new IteratorProxy(getIteratorDirect(this), {
		      mapper: mapper,
		      inner: null
		    });
		  }
		});
		return es_iterator_flatMap;
	}

	var hasRequiredEsnext_iterator_flatMap;

	function requireEsnext_iterator_flatMap () {
		if (hasRequiredEsnext_iterator_flatMap) return esnext_iterator_flatMap;
		hasRequiredEsnext_iterator_flatMap = 1;
		// TODO: Remove from `core-js@4`
		requireEs_iterator_flatMap();
		return esnext_iterator_flatMap;
	}

	requireEsnext_iterator_flatMap();

	const _logger$3 = new Logger("new-ui", "legacy-profile");

	/** Elements of the copies that forward clicks to the original element. */
	const CLICKABLE = "a, button";

	/** X's ad for the verified badge, shown on the own profile. */
	const PREMIUM_LINK = "a[href^=\"/i/premium_sign_up\"]";

	/** Below this width X has no right sidebar, which holds name, bio, etc. in narrow windows. */
	const TWO_COLUMNS_MIN_WIDTH = 1024;

	/** The parts of X's profile header. */

	let _pathname = location.pathname;

	/** original element of each clickable element in the copies */
	const _originals = new WeakMap();

	/**
	 * Shows profile pages in the old layout: banner over the whole width, a bar with the numbers and
	 * buttons below it, and name, bio, etc. in the left sidebar.
	 *
	 * X's own header stays in place (hidden by css), because the app would break if its elements were
	 * moved. Copies are shown instead, and clicks on them are forwarded to the original elements.
	 * @option legacyProfile
	 */
	function initializeNewUiLegacyProfile() {
	  onNewUiLocationChange(pathname => {
	    // dialogs and photos open over the profile
	    const [name, tab] = pathname.split("/").filter(p => p.length > 0);
	    if (!["compose", "settings"].includes(name) && !["photo", "header_photo"].includes(tab)) _pathname = pathname;
	  });

	  // not <div>: the only one in the frame is the grid of the columns
	  const banner = document.createElement("section");
	  banner.className = "gt2-legacy-profile-banner";
	  const nav = document.createElement("nav");
	  nav.className = "gt2-legacy-profile-nav";
	  nav.innerHTML = /*html*/"\n        <div class=\"gt2-legacy-profile-nav-left\">\n            <a class=\"gt2-legacy-profile-avatar\"><img alt=\"\"></a>\n            <div class=\"gt2-legacy-profile-nav-name\"></div>\n        </div>\n        <div class=\"gt2-legacy-profile-nav-center\"></div>\n        <div class=\"gt2-legacy-profile-nav-right\"></div>";
	  const info = document.createElement("div");
	  info.className = "gt2-legacy-profile-info";
	  for (const container of [banner, nav, info]) container.addEventListener("click", forwardClick);
	  const root = document.documentElement;
	  const updateScrolled = () => {
	    const scrolled = nav.isConnected && banner.getBoundingClientRect().bottom <= nav.getBoundingClientRect().top - 1;
	    if (root.hasAttribute("data-gt2-legacy-profile-scrolled") != scrolled) root.toggleAttribute("data-gt2-legacy-profile-scrolled", scrolled);
	  };
	  window.addEventListener("scroll", updateScrolled, {
	    passive: true
	  });
	  const render = (original, user) => {
	    var _ref, _user$avatarUrl$repla, _user$avatarUrl, _original$avatar$quer, _findTabs;
	    // banner
	    if (user.bannerUrl) {
	      const link = document.createElement("a");
	      const image = document.createElement("img");
	      image.src = "".concat(user.bannerUrl, "/1500x500");
	      image.alt = "";
	      link.append(image);
	      setOriginal(link, original.banner);
	      banner.replaceChildren(link);
	    } else banner.replaceChildren();

	    // avatar
	    const avatar = nav.querySelector(".gt2-legacy-profile-avatar");
	    const image = avatar.querySelector("img");
	    const avatarUrl = (_ref = (_user$avatarUrl$repla = (_user$avatarUrl = user.avatarUrl) === null || _user$avatarUrl === void 0 ? void 0 : _user$avatarUrl.replace(REGEX.AVATAR_SUFFIX, "_400x400")) !== null && _user$avatarUrl$repla !== void 0 ? _user$avatarUrl$repla : (_original$avatar$quer = original.avatar.querySelector("img")) === null || _original$avatar$quer === void 0 ? void 0 : _original$avatar$quer.src) !== null && _ref !== void 0 ? _ref : "";
	    if (image.getAttribute("src") != avatarUrl) image.src = avatarUrl;
	    avatar.classList.toggle("gt2-square", user.squareAvatar);
	    setOriginal(avatar, original.avatar);
	    const copyInfo = line => {
	      const element = copy(line);
	      if (line == original.name) element.querySelectorAll(".x-button").forEach(e => e.remove());
	      return element;
	    };
	    nav.querySelector(".gt2-legacy-profile-nav-name").replaceChildren(copyInfo(original.name));

	    // numbers
	    const stats = [[getLocalizedString("statsTweets"), user.tweets, (_findTabs = findTabs()) === null || _findTabs === void 0 ? void 0 : _findTabs.querySelector("[role=tab]")], [getLocalizedString("statsFollowing"), user.following, original.following], [getLocalizedString("statsFollowers"), user.followers, original.followers]];
	    nav.querySelector(".gt2-legacy-profile-nav-center").replaceChildren(...stats.filter(_ref2 => {
	      let [, count] = _ref2;
	      return typeof count == "number";
	    }).map((_ref3, i) => {
	      let [label, count, target] = _ref3;
	      const stat = document.createElement("a");
	      stat.title = count.humanize();
	      stat.classList.toggle("gt2-active", i == 0);
	      for (const text of [label, count.humanizeShort()]) {
	        const line = document.createElement("div");
	        line.textContent = text;
	        stat.append(line);
	      }
	      setOriginal(stat, target);
	      return stat;
	    }));
	    nav.querySelector(".gt2-legacy-profile-nav-right").replaceChildren(...original.buttons.map(copy));
	    info.replaceChildren(...[...original.info, original.affiliates].filter(e => e).map(copyInfo));
	  };
	  const twoColumns = window.matchMedia("(min-width: ".concat(TWO_COLUMNS_MIN_WIDTH, "px)"));
	  let lastContent = null;
	  const update = () => {
	    const original = Settings.get("legacyProfile") && twoColumns.matches && getPageType(_pathname) == "profile" ? findHeader() : null;
	    const frame = document.querySelector("[data-app-frame]");
	    const sidebar = document.querySelector(".gt2-left-sidebar-inner");
	    if (!original || !frame || !sidebar) {
	      if (root.hasAttribute("data-gt2-legacy-profile")) root.removeAttribute("data-gt2-legacy-profile");
	      for (const e of [banner, nav, info]) if (e.isConnected) e.remove();
	      document.querySelectorAll("[data-gt2-legacy-profile-original]").forEach(e => e.removeAttribute("data-gt2-legacy-profile-original"));
	      return;
	    }
	    if (!root.hasAttribute("data-gt2-legacy-profile")) root.setAttribute("data-gt2-legacy-profile", "");
	    for (const block of original.blocks) if (!block.hasAttribute("data-gt2-legacy-profile-original")) block.setAttribute("data-gt2-legacy-profile-original", "");
	    const grid = frame.querySelector(":scope > div");
	    if (nav.nextElementSibling != grid || banner.nextElementSibling != nav) grid.before(banner, nav);
	    if (info.parentElement != sidebar) sidebar.prepend(info);
	    const user = getUserData(original.name);
	    const content = JSON.stringify([user, ...[original.banner, ...original.info, ...original.buttons, original.affiliates].map(e => {
	      var _e$outerHTML;
	      return (_e$outerHTML = e === null || e === void 0 ? void 0 : e.outerHTML) !== null && _e$outerHTML !== void 0 ? _e$outerHTML : "";
	    })]);
	    if (content == lastContent) return;
	    lastContent = content;
	    render(original, user);
	    updateScrolled();
	    _logger$3.debug("updated legacy profile header");
	  };
	  keepAlive(update);
	  twoColumns.addEventListener("change", update);
	}
	function findTabs() {
	  return document.querySelector("main [role=tablist]");
	}

	/**
	 * Finds the parts of X's profile header, null if the page has none (yet).
	 */
	function findHeader() {
	  var _document$querySelect, _name$parentElement, _lines$querySelector, _blocks$map$find;
	  const name = (_document$querySelect = document.querySelector("main h1")) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.closest("div.items-start");
	  const tabs = findTabs();
	  // name and avatar are the first of the lines (bio, items, ...)
	  const lines = name === null || name === void 0 || (_name$parentElement = name.parentElement) === null || _name$parentElement === void 0 ? void 0 : _name$parentElement.parentElement;
	  const avatar = lines === null || lines === void 0 || (_lines$querySelector = lines.querySelector(".x-avatar")) === null || _lines$querySelector === void 0 ? void 0 : _lines$querySelector.closest("a, button");
	  if (!tabs || !avatar) return null;

	  // the smallest element with both the header and the tabs
	  let root = lines.parentElement;
	  while (root && !root.contains(tabs)) root = root.parentElement;
	  if (!root) return null;
	  const children = Array.from(root.children);
	  const blocks = children.slice(0, children.findIndex(e => e.contains(tabs)));
	  const following = lines.querySelector("a[href$=\"/following\"]");
	  const info = Array.from(lines.children).slice(1).filter(e => (!following || !e.contains(following)) && !e.querySelector(PREMIUM_LINK));
	  return {
	    banner: (_blocks$map$find = blocks.map(e => e.matches("a[href$=\"/header_photo\"]") ? e : e.querySelector("a[href$=\"/header_photo\"]")).find(e => e)) !== null && _blocks$map$find !== void 0 ? _blocks$map$find : null,
	    avatar,
	    name,
	    info: [name, ...info],
	    // not <span>: the follow button has hidden ones that reserve the width of its other labels
	    buttons: blocks.flatMap(e => Array.from(e.querySelectorAll(":is(a, button).x-button")))
	    // the name can have a button to get verified
	    .filter(e => !e.matches(PREMIUM_LINK) && ![name, ...info].some(line => line.contains(e))),
	    following,
	    followers: lines.querySelector("a:is([href$=\"/verified_followers\"], [href$=\"/followers\"])"),
	    affiliates: lines.querySelector("a[href$=\"/affiliates\"]"),
	    blocks
	  };
	}
	/**
	 * Reads the user of the profile from the data the app has loaded.
	 * @param name the element of the name
	 */
	function getUserData(name) {
	  try {
	    const source = getRelaySource(name);
	    for (let fiber = getFiber(name); source && fiber; fiber = fiber.return) {
	      var _fiber$memoizedProps, _linked, _linked2, _linked3, _linked4, _linked5;
	      const id = (_fiber$memoizedProps = fiber.memoizedProps) === null || _fiber$memoizedProps === void 0 || (_fiber$memoizedProps = _fiber$memoizedProps.user) === null || _fiber$memoizedProps === void 0 ? void 0 : _fiber$memoizedProps.__id;
	      if (typeof id != "string") continue;
	      const user = source.get(id);
	      const linked = key => {
	        var _user$key;
	        return user !== null && user !== void 0 && (_user$key = user[key]) !== null && _user$key !== void 0 && _user$key.__ref ? source.get(user[key].__ref) : null;
	      };
	      return {
	        tweets: (_linked = linked("tweet_counts")) === null || _linked === void 0 ? void 0 : _linked.tweets,
	        following: (_linked2 = linked("relationship_counts")) === null || _linked2 === void 0 ? void 0 : _linked2.following,
	        followers: (_linked3 = linked("relationship_counts")) === null || _linked3 === void 0 ? void 0 : _linked3.followers,
	        avatarUrl: (_linked4 = linked("avatar")) === null || _linked4 === void 0 ? void 0 : _linked4.image_url,
	        bannerUrl: (_linked5 = linked("banner")) === null || _linked5 === void 0 ? void 0 : _linked5.image_url,
	        squareAvatar: (user === null || user === void 0 ? void 0 : user.profile_image_shape) == "Square"
	      };
	    }
	  } catch (e) {
	    _logger$3.error("couldn't read the user of the profile", e);
	  }
	  return {};
	}
	function setOriginal(element, original) {
	  const href = original === null || original === void 0 ? void 0 : original.getAttribute("href");
	  if (href) element.href = href;
	  if (original) _originals.set(element, original);
	}

	/**
	 * Copies an element and remembers the originals of everything clickable in it.
	 */
	function copy(original) {
	  const element = original.cloneNode(true);
	  const originals = [original, ...Array.from(original.querySelectorAll("*"))];
	  const copies = [element, ...Array.from(element.querySelectorAll("*"))];
	  copies.forEach((e, i) => {
	    e.removeAttribute("id");
	    // hides images until the app notices that they are loaded, which never happens in the hidden original
	    e.removeAttribute("data-loading");
	    if (e.matches(CLICKABLE)) _originals.set(e, originals[i]);
	    // the position is only for the original (see forwardClick)
	    if (e.hasAttribute("data-gt2-legacy-profile-moved")) {
	      e.removeAttribute("data-gt2-legacy-profile-moved");
	      for (const property of ["position", "left", "top", "width", "height"]) e.style.removeProperty(property);
	    }
	  });
	  return element;
	}

	/**
	 * Forwards a click on a copy to the original element.
	 */
	function forwardClick(event) {
	  const target = event.target.closest(CLICKABLE);
	  const original = target && _originals.get(target);
	  // links to other sites and new tabs work without the app
	  if (!original || original.getAttribute("target") == "_blank" || target.hasAttribute("href") && (event.ctrlKey || event.metaKey || event.shiftKey)) return;
	  event.preventDefault();
	  event.stopPropagation();

	  // menus open next to the original button
	  if (target.matches("button")) {
	    const rect = target.getBoundingClientRect();
	    original.setAttribute("data-gt2-legacy-profile-moved", "");
	    Object.assign(original.style, {
	      position: "fixed",
	      left: "".concat(rect.left, "px"),
	      top: "".concat(rect.top, "px"),
	      width: "".concat(rect.width, "px"),
	      height: "".concat(rect.height, "px")
	    });
	  }
	  original.click();
	}

	/**
	 * Fits the chat (DM) app below the navbar.
	 */
	function initializeNewUiMessages() {
	  keepAlive(() => {
	    if (document.documentElement.dataset.gt2Page != "messages") return;
	    document.querySelectorAll("[data-app-frame] main div[class*='h-(--x-page-height)']").forEach(host => addChatAppStyle(host));
	  });
	}

	const _logger$2 = new Logger("new-ui", "settings");
	const GT2_SETTINGS_PATH = "/settings/gt2";

	/** whether the GT2 settings are selected in the settings dialog */
	let _open = false;

	/**
	 * Adds a "GoodTwitter2" entry to the settings dialog of the new web app and shows the
	 * GT2 settings in the dialog's detail pane when it is selected.
	 *
	 * The app's router doesn't know /settings/gt2 (and follows history.pushState, showing
	 * "page not found"), so the address stays at the current settings page and the panel is
	 * drawn over the pane the router shows.
	 */
	function initializeNewUiSettings() {
	  keepAlive(addMenuEntry);
	  keepAlive(() => {
	    if (_open) showPanel();
	  });

	  // any navigation (another settings page, closing the dialog) closes the panel
	  onNewUiLocationChange(() => closePanel());
	}

	/**
	 * Gets the settings category list of the settings dialog.
	 * @returns the list, or null if the dialog is not open
	 */
	function getCategoryList() {
	  return document.querySelector("nav ul[role=list]:has(a[href=\"/settings/about\"])");
	}

	/**
	 * Gets the detail pane (right side) of the settings dialog.
	 * @returns the pane, or null if the dialog is not open
	 */
	function getDetailPane() {
	  var _nav$parentElement;
	  const nav = document.querySelector("nav:has(a[href=\"/settings/about\"])");
	  // nav > wrapper (display: contents) > row; the pane is the last child of the row
	  const pane = nav === null || nav === void 0 || (_nav$parentElement = nav.parentElement) === null || _nav$parentElement === void 0 || (_nav$parentElement = _nav$parentElement.parentElement) === null || _nav$parentElement === void 0 ? void 0 : _nav$parentElement.lastElementChild;
	  return pane && !pane.contains(nav) ? pane : null;
	}
	function addMenuEntry() {
	  var _list$querySelector, _link$querySelector;
	  const list = getCategoryList();
	  if (!list || list.querySelector(".gt2-new-ui-settings-entry")) return;
	  const template = (_list$querySelector = list.querySelector("a[href=\"/settings/about\"]")) === null || _list$querySelector === void 0 ? void 0 : _list$querySelector.closest("li");
	  if (!template) return;

	  // copy the look of an existing entry, without its icon
	  const item = template.cloneNode(true);
	  const link = item.querySelector("a");
	  link.classList.add("gt2-new-ui-settings-entry");
	  link.setAttribute("href", GT2_SETTINGS_PATH);
	  link.removeAttribute("aria-current");
	  const labelSpan = Array.from(link.querySelectorAll("span")).find(e => e.children.length == 0 && e.textContent.trim().length > 0);
	  if (labelSpan) labelSpan.textContent = "GoodTwitter2";
	  (_link$querySelector = link.querySelector("svg")) === null || _link$querySelector === void 0 || _link$querySelector.remove();
	  list.append(item);
	  link.addEventListener("click", event => {
	    event.preventDefault();
	    _open = true;
	    showPanel();
	  });

	  // any other entry: the app navigates by itself, just close the panel
	  list.addEventListener("click", event => {
	    const target = event.target;
	    if (!target.closest(".gt2-new-ui-settings-entry") && target.closest("a")) closePanel();
	  });
	  _logger$2.debug("added gt2 settings entry");
	}
	function showPanel() {
	  const pane = getDetailPane();
	  if (!pane) return;

	  // runs on every change of the document (keepAlive), so only write when needed:
	  // writing an attribute, even with the same value, is a change and would loop
	  if (!("gt2SettingsOpen" in document.documentElement.dataset)) document.documentElement.dataset.gt2SettingsOpen = "";
	  if (!pane.classList.contains("gt2-new-ui-settings-pane")) pane.classList.add("gt2-new-ui-settings-pane");
	  if (pane.querySelector(".gt2-new-ui-settings-panel")) return;
	  const panel = document.createElement("div");
	  panel.className = "gt2-new-ui-settings-panel";
	  pane.append(panel);
	  renderSettings(panel, "afterbegin");
	  _logger$2.debug("showing gt2 settings");
	}
	function closePanel() {
	  _open = false;
	  if ("gt2SettingsOpen" in document.documentElement.dataset) delete document.documentElement.dataset.gt2SettingsOpen;
	  document.querySelectorAll(".gt2-new-ui-settings-panel").forEach(e => e.remove());
	  document.querySelectorAll(".gt2-new-ui-settings-pane").forEach(e => e.classList.remove("gt2-new-ui-settings-pane"));
	  _logger$2.debug("closed gt2 settings");
	}

	const _logger$1 = new Logger("new-ui", "colors");

	/**
	 * Uses the accent color chosen in the X display settings (and the custom
	 * color option of GT2) for the GT2 elements.
	 *
	 * The new web app sets the accent with `data-accent` on <html> and exposes it
	 * as the CSS variable `--x-fg-brand`. GT2 styles use `--color-raw-accent`
	 * ("r, g, b"), so the value is copied over whenever it changes.
	 * @option colorOverride
	 */
	function initializeNewUiColors() {
	  // @option colorOverride (also restores it when <html> is rendered again)
	  keepAlive(() => {
	    if (!Settings.get("colorOverride")) return;
	    const colorOverride = Settings.get("colorOverrideValue");
	    const root = document.documentElement;
	    if (root.style.getPropertyValue("--color-raw-accent-override") != colorOverride) {
	      root.style.setProperty("--color-raw-accent-override", colorOverride);
	      _logger$1.debug("set --color-raw-accent-override to \"".concat(colorOverride, "\""));
	    }
	  });

	  // X accent color
	  let observedRoot = null;
	  const observer = new MutationObserver(updateAccentColor);
	  keepAlive(() => {
	    updateAccentColor();
	    // the accent can be changed in the display settings without a reload
	    if (observedRoot != document.documentElement) {
	      observedRoot = document.documentElement;
	      observer.disconnect();
	      observer.observe(observedRoot, {
	        attributes: true,
	        attributeFilter: ["data-accent", "data-theme"]
	      });
	    }
	  });
	}

	/** `--x-blue-500` */
	const X_DEFAULT_BLUE = "29, 155, 240";
	let _context = null;

	/**
	 * Copies the current X accent color to `--color-raw-accent-normal`.
	 * Does nothing when the value did not change, since writing to the document
	 * would trigger the keep-alive tasks again (so no probe element either).
	 */
	function updateAccentColor() {
	  const root = document.documentElement;
	  const brand = getComputedStyle(root).getPropertyValue("--x-fg-brand").trim();
	  if (!brand) return;

	  // let a canvas normalize the color (hex, rgb() or color-mix()) to "#rrggbb" or "rgba(...)"
	  _context !== null && _context !== void 0 ? _context : _context = document.createElement("canvas").getContext("2d");
	  _context.fillStyle = "#000";
	  _context.fillStyle = brand;
	  const color = String(_context.fillStyle);
	  let rgb;
	  const hex = color.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
	  const fn = color.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
	  if (hex) rgb = hex.slice(1).map(v => parseInt(v, 16));else if (fn) rgb = fn.slice(1).map(v => Math.round(parseFloat(v)));else {
	    _logger$1.warn("couldn't parse the accent color \"".concat(brand, "\""));
	    return;
	  }

	  // X's default blue: keep the classic GT2 blue (same as the old UI)
	  const raw = rgb.join(", ");
	  if (raw == X_DEFAULT_BLUE) {
	    if (root.style.getPropertyValue("--color-raw-accent-normal")) {
	      root.style.removeProperty("--color-raw-accent-normal");
	      _logger$1.debug("reset --color-raw-accent-normal");
	    }
	  } else if (root.style.getPropertyValue("--color-raw-accent-normal") != raw) {
	    root.style.setProperty("--color-raw-accent-normal", raw);
	    _logger$1.debug("set --color-raw-accent-normal to \"".concat(raw, "\""));
	  }
	}

	/**
	 * The classic heading of the trends ("Trends for you").
	 *
	 * Only the languages whose classic wording is known are listed; the others
	 * keep the current heading of X.
	 */
	const CLASSIC_TRENDS_TITLES = {
	  en: "Trends for you",
	  ja: "おすすめトレンド"
	};

	/**
	 * Shows the classic heading of the trends, if it is known for the current language.
	 *
	 * The heading of X stays in the DOM and is replaced by css
	 * (`html[data-gt2-trends-title]`), so that X can still update it.
	 */
	function applyClassicTrendsTitle() {
	  const root = document.documentElement;
	  const title = CLASSIC_TRENDS_TITLES[getLanguage()];
	  if (!title) {
	    delete root.dataset.gt2TrendsTitle;
	    return;
	  }
	  if (root.dataset.gt2TrendsTitle != title) {
	    root.dataset.gt2TrendsTitle = title;
	    root.style.setProperty("--gt2-trends-title", JSON.stringify(title));
	  }
	}

	/**
	 * Appends "(old UI)" / "(new UI)" to the copyright line in the right sidebar footer,
	 * e.g. "© 2026 X Corp. (new UI)".
	 *
	 * X switches accounts between its old and new frontends, which look the same with GT2 on,
	 * so this shows which one is active (also useful for bug reports).
	 * Idempotent: call it again whenever the footer may have been rendered again.
	 * @param newUi whether the new x.com web app is active
	 */
	function addUiIndicatorToFooter(newUi) {
	  const footer = document.querySelector("nav:has(a[href*=\"/tos\"]):not(.gt2-nav)");
	  if (!footer || footer.querySelector(".gt2-ui-indicator")) return;
	  const copyright = Array.from(footer.children).find(e => e.textContent.includes("©"));
	  if (!copyright) return;

	  // inside the copyright element, so it shares its font and doesn't change the footer's layout
	  const indicator = document.createElement("span");
	  indicator.className = "gt2-ui-indicator";
	  indicator.textContent = " (".concat(getLocalizedString(newUi ? "uiIndicatorNew" : "uiIndicatorOld"), ")");
	  copyright.append(indicator);
	}

	var css_248z = "/*! Pickr 1.9.1 MIT | https://github.com/Simonwep/pickr */.pickr{overflow:visible;position:relative;transform:translateY(0)}.pickr *{-webkit-appearance:none;border:none;box-sizing:border-box;outline:none}.pickr .pcr-button{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 50 50\" stroke=\"%2342445A\" stroke-width=\"5px\" stroke-linecap=\"round\"><path d=\"M45,45L5,5\"></path><path d=\"M45,5L5,45\"></path></svg>') no-repeat 50%;background-size:0;border-radius:.15em;cursor:pointer;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;height:2em;padding:.5em;position:relative;transition:all .3s;width:2em}.pickr .pcr-button:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:.5em;z-index:-1;z-index:auto}.pickr .pcr-button:after,.pickr .pcr-button:before{border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%}.pickr .pcr-button:after{background:var(--pcr-color);transition:background .3s}.pickr .pcr-button.clear{background-size:70%}.pickr .pcr-button.clear:before{opacity:0}.pickr .pcr-button.clear:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px var(--pcr-color)}.pickr .pcr-button.disabled{cursor:not-allowed}.pcr-app *,.pickr *{-webkit-appearance:none;border:none;box-sizing:border-box;outline:none}.pcr-app button.pcr-active,.pcr-app button:focus,.pcr-app input.pcr-active,.pcr-app input:focus,.pickr button.pcr-active,.pickr button:focus,.pickr input.pcr-active,.pickr input:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px var(--pcr-color)}.pcr-app .pcr-palette,.pcr-app .pcr-slider,.pickr .pcr-palette,.pickr .pcr-slider{transition:box-shadow .3s}.pcr-app .pcr-palette:focus,.pcr-app .pcr-slider:focus,.pickr .pcr-palette:focus,.pickr .pcr-slider:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px rgba(0,0,0,.25)}.pcr-app{background:#fff;border-radius:.1em;box-shadow:0 .15em 1.5em 0 rgba(0,0,0,.1),0 0 1em 0 rgba(0,0,0,.03);display:flex;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;left:0;opacity:0;position:fixed;top:0;transition:opacity .3s,visibility 0s .3s;visibility:hidden;z-index:10000}.pcr-app.visible{opacity:1;transition:opacity .3s;visibility:visible}.pcr-app .pcr-swatches{display:flex;flex-wrap:wrap;margin-top:.75em}.pcr-app .pcr-swatches.pcr-last{margin:0}@supports (display:grid){.pcr-app .pcr-swatches{align-items:center;display:grid;grid-template-columns:repeat(auto-fit,1.75em)}}.pcr-app .pcr-swatches>button{background:transparent;border-radius:.15em;cursor:pointer;flex-shrink:0;font-size:1em;height:calc(1.75em - 5px);justify-self:center;margin:2.5px;overflow:hidden;position:relative;transition:all .15s;width:calc(1.75em - 5px);z-index:1}.pcr-app .pcr-swatches>button:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:6px;border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}.pcr-app .pcr-swatches>button:after{background:var(--pcr-color);border:1px solid rgba(0,0,0,.05);border-radius:.15em;box-sizing:border-box;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%}.pcr-app .pcr-swatches>button:hover{filter:brightness(1.05)}.pcr-app .pcr-swatches>button:not(.pcr-active){box-shadow:none}.pcr-app .pcr-interaction{align-items:center;display:flex;flex-wrap:wrap;margin:0 -.2em}.pcr-app .pcr-interaction>*{margin:0 .2em}.pcr-app .pcr-interaction input{background:#f1f3f4;border-radius:.15em;color:#75797e;cursor:pointer;font-size:.75em;letter-spacing:.07em;margin-top:.75em;padding:.45em .5em;text-align:center;transition:all .15s}.pcr-app .pcr-interaction input:hover{filter:brightness(.975)}.pcr-app .pcr-interaction input:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px rgba(66,133,244,.75)}.pcr-app .pcr-interaction .pcr-result{background:#f1f3f4;border-radius:.15em;color:#75797e;cursor:text;flex:1 1 8em;min-width:8em;text-align:left;transition:all .2s}.pcr-app .pcr-interaction .pcr-result::-moz-selection{background:#4285f4;color:#fff}.pcr-app .pcr-interaction .pcr-result::selection{background:#4285f4;color:#fff}.pcr-app .pcr-interaction .pcr-type.active{background:#4285f4;color:#fff}.pcr-app .pcr-interaction .pcr-cancel,.pcr-app .pcr-interaction .pcr-clear,.pcr-app .pcr-interaction .pcr-save{color:#fff;width:auto}.pcr-app .pcr-interaction .pcr-cancel:hover,.pcr-app .pcr-interaction .pcr-clear:hover,.pcr-app .pcr-interaction .pcr-save:hover{filter:brightness(.925)}.pcr-app .pcr-interaction .pcr-save{background:#4285f4}.pcr-app .pcr-interaction .pcr-cancel,.pcr-app .pcr-interaction .pcr-clear{background:#f44250}.pcr-app .pcr-interaction .pcr-cancel:focus,.pcr-app .pcr-interaction .pcr-clear:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px rgba(244,66,80,.75)}.pcr-app .pcr-selection .pcr-picker{border:2px solid #fff;border-radius:100%;height:18px;position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:18px}.pcr-app .pcr-selection .pcr-color-chooser,.pcr-app .pcr-selection .pcr-color-opacity,.pcr-app .pcr-selection .pcr-color-palette{cursor:grab;cursor:-webkit-grab;display:flex;flex-direction:column;position:relative;-webkit-user-select:none;-moz-user-select:none;user-select:none}.pcr-app .pcr-selection .pcr-color-chooser:active,.pcr-app .pcr-selection .pcr-color-opacity:active,.pcr-app .pcr-selection .pcr-color-palette:active{cursor:grabbing;cursor:-webkit-grabbing}.pcr-app[data-theme=classic]{max-width:95vw;padding:.8em;width:28.5em}.pcr-app[data-theme=classic] .pcr-selection{display:flex;flex-grow:1;justify-content:space-between}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview{display:flex;flex-direction:column;justify-content:space-between;margin-right:.75em;position:relative;width:2em;z-index:1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:.5em;border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-last-color{border-radius:.15em .15em 0 0;cursor:pointer;z-index:2}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-current-color{border-radius:0 0 .15em .15em}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-current-color,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-last-color{background:var(--pcr-color);height:50%;width:100%}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-palette{height:8em;width:100%;z-index:1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-palette .pcr-palette{border-radius:.15em;flex-grow:1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-palette .pcr-palette:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:.5em;border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity{margin-left:.75em}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser .pcr-picker,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity .pcr-picker{left:50%;transform:translateX(-50%)}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser .pcr-slider,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity .pcr-slider{border-radius:50em;flex-grow:1;width:8px}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser .pcr-slider{background:linear-gradient(180deg,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity .pcr-slider{background:linear-gradient(180deg,transparent,#000),url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:100%,50%}:root{--color-accent:rgb(var(--color-raw-accent));--color-raw-accent:var(--color-raw-accent-override,var(--color-raw-accent-normal));--color-raw-accent-normal:29,161,242;--font-increment:calc(var(--font-size) - 15px);--font-size:14px;--scrollbar-width:17px;--square-avatars-border-radius:10%}[data-theme=light]{--color-bg:#e6ecf0;--color-raw-bg:230,236,240;--color-elem:#fff;--color-raw-elem:255,255,255;--color-elem-sel:#f7f9fa;--color-raw-elem-sel:247,249,250;--color-gray:#5b7083;--color-raw-gray:91,112,131;--color-gray-dark:#e6ecf0;--color-raw-gray-dark:230,236,240;--color-gray-dark-2:#c4cfd6;--color-raw-gray-dark-2:196,207,214;--color-gray-light:#657786;--color-raw-gray-light:101,119,134;--color-navbar:#fff;--color-raw-navbar:255,255,255;--color-text:#14171a;--color-raw-text:20,23,26;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:rgba(101,119,134,.15);--color-raw-shadow:101,119,134;--color-backdrop:rgba(0,0,0,.4);--color-raw-backdrop:0,0,0;--color-blue:#1da1f2;--color-raw-blue:29,161,242;--color-green:#17bf63;--color-raw-green:23,191,99;--color-red:#e0245e;--color-raw-red:224,36,94;--color-red-dark:#ca2055;--color-raw-red-dark:202,32,85;--color-yellow:#ffad1f;--color-raw-yellow:255,173,31}[data-theme=dim]{--color-yellow:#ffad1f;--color-raw-yellow:255,173,31;--color-red-dark:#ca2055;--color-raw-red-dark:202,32,85;--color-red:#e0245e;--color-raw-red:224,36,94;--color-green:#17bf63;--color-raw-green:23,191,99;--color-blue:#1da1f2;--color-raw-blue:29,161,242;--color-bg:#10171e;--color-raw-bg:16,23,30;--color-elem:#15202b;--color-raw-elem:21,32,43;--color-elem-sel:#1e2732;--color-raw-elem-sel:30,39,50;--color-gray:#657786;--color-raw-gray:101,119,134;--color-gray-dark:#38444d;--color-raw-gray-dark:56,68,77;--color-gray-dark-2:#3d5466;--color-raw-gray-dark-2:61,84,102;--color-gray-light:#8899a6;--color-raw-gray-light:136,153,166;--color-navbar:#1c2938;--color-raw-navbar:28,41,56;--color-text:#fff;--color-raw-text:255,255,255;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:rgba(136,153,166,.15);--color-raw-shadow:136,153,166;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131}[data-theme=dark]{--color-yellow:#ffad1f;--color-raw-yellow:255,173,31;--color-red-dark:#ca2055;--color-raw-red-dark:202,32,85;--color-red:#e0245e;--color-raw-red:224,36,94;--color-green:#17bf63;--color-raw-green:23,191,99;--color-blue:#1da1f2;--color-raw-blue:29,161,242;--color-bg:#000;--color-raw-bg:0,0,0;--color-elem:#000;--color-raw-elem:0,0,0;--color-elem-sel:#15181c;--color-raw-elem-sel:21,24,28;--color-gray:#657786;--color-raw-gray:101,119,134;--color-gray-dark:#38444d;--color-raw-gray-dark:56,68,77;--color-gray-dark-2:#2f3336;--color-raw-gray-dark-2:47,51,54;--color-gray-light:#6e767d;--color-raw-gray-light:110,118,125;--color-navbar:#15181c;--color-raw-navbar:21,24,28;--color-text:#d9d9d9;--color-raw-text:217,217,217;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:hsla(0,0%,100%,.15);--color-raw-shadow:255,255,255;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131}[data-theme=light-hc]{--color-bg:#e6ecf0;--color-raw-bg:230,236,240;--color-elem:#fff;--color-raw-elem:255,255,255;--color-elem-sel:#f7f9fa;--color-raw-elem-sel:247,249,250;--color-gray:#3b4c5c;--color-raw-gray:59,76,92;--color-gray-dark:#aab8c2;--color-raw-gray-dark:170,184,194;--color-gray-dark-2:#c4cfd6;--color-raw-gray-dark-2:196,207,214;--color-gray-light:#3b4c5c;--color-raw-gray-light:59,76,92;--color-navbar:#fff;--color-raw-navbar:255,255,255;--color-text:#141d26;--color-raw-text:20,29,38;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:rgba(101,119,134,.15);--color-raw-shadow:101,119,134;--color-backdrop:rgba(0,0,0,.4);--color-raw-backdrop:0,0,0;--color-blue:#264a9d;--color-raw-blue:38,74,157;--color-green:#096633;--color-raw-green:9,102,51;--color-red:#9f0c3a;--color-raw-red:159,12,58;--color-red-dark:#a9244e;--color-raw-red-dark:169,36,78;--color-yellow:#79500b;--color-raw-yellow:121,80,11}[data-theme=dim-hc]{--color-bg:#10171e;--color-raw-bg:16,23,30;--color-elem:#15202b;--color-raw-elem:21,32,43;--color-elem-sel:#182430;--color-raw-elem-sel:24,36,48;--color-gray:#b8cbd9;--color-raw-gray:184,203,217;--color-gray-dark:#384458;--color-raw-gray-dark:56,68,88;--color-gray-dark-2:#3d5466;--color-raw-gray-dark-2:61,84,102;--color-gray-light:#b8cbd9;--color-raw-gray-light:184,203,217;--color-navbar:#1c2938;--color-raw-navbar:28,41,56;--color-text:#fff;--color-raw-text:255,255,255;--color-text-2:#0f1419;--color-raw-text-2:15,20,25;--color-shadow:rgba(136,153,166,.15);--color-raw-shadow:136,153,166;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131;--color-blue:#70c8ff;--color-raw-blue:112,200,255;--color-green:#66d397;--color-raw-green:102,211,151;--color-red:#f098b3;--color-raw-red:240,152,179;--color-red-dark:#d889a1;--color-raw-red-dark:216,137,161;--color-yellow:#ffcb70;--color-raw-yellow:255,203,112}[data-theme=dark-hc]{--color-bg:#050505;--color-raw-bg:5,5,5;--color-elem:#050505;--color-raw-elem:5,5,5;--color-elem-sel:#0e1012;--color-raw-elem-sel:14,16,18;--color-gray:#929ca6;--color-raw-gray:146,156,166;--color-gray-dark:#3d4145;--color-raw-gray-dark:61,65,69;--color-gray-dark-2:#2f3336;--color-raw-gray-dark-2:47,51,54;--color-gray-light:#929ca6;--color-raw-gray-light:146,156,166;--color-navbar:#15181c;--color-raw-navbar:21,24,28;--color-text:#fff;--color-raw-text:255,255,255;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:hsla(0,0%,100%,.15);--color-raw-shadow:255,255,255;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131;--color-text2:#0f1419;--color-raw-text2:15,20,25}body{--gt2-main-width:600px}body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *){--gt2-sidebars-space:0px;--gt2-main-width:clamp(600px,100vw - var(--scrollbar-width,17px) - var(--gt2-sidebars-space) - 20px,var(--gt2-wider-main-width,800px))}@media (min-width:1024px){body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *){--gt2-sidebars-space:360px}body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *).gt2-opt-small-sidebars{--gt2-sidebars-space:300px}}@media (min-width:1230px){body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *).gt2-opt-small-sidebars:not(.gt2-opt-left-sidebar-only){--gt2-sidebars-space:600px}}@media (min-width:1350px){body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *):not(.gt2-opt-small-sidebars):not(.gt2-opt-left-sidebar-only){--gt2-sidebars-space:720px}}html.gt2-new-ui .gt2-nav{align-items:stretch;background-color:var(--color-navbar);border-bottom:1px solid rgba(0,0,0,.25);box-sizing:border-box;display:flex;font-family:var(--font-family,inherit);height:46px;justify-content:space-between;left:0;padding:0 max(10px,(100% - calc(var(--gt2-main-width) + 10px + var(--gt2-sidebar-width)))/2);position:fixed;right:0;top:0;z-index:30}@media (min-width:1350px){html.gt2-new-ui .gt2-nav:where(body:not(.gt2-opt-left-sidebar-only) *){padding:0 max(10px,(100% - calc(var(--gt2-main-width) + 20px + var(--gt2-sidebar-width)*2))/2)}}@media (min-width:1230px) and (max-width:1349.98px){html.gt2-new-ui .gt2-nav:is(body.gt2-opt-small-sidebars:not(.gt2-opt-left-sidebar-only) *){padding:0 max(10px,(100% - calc(var(--gt2-main-width) + 20px + var(--gt2-sidebar-width)*2))/2)}}html.gt2-new-ui .gt2-nav svg{fill:currentColor;height:22px;width:22px}html.gt2-new-ui .gt2-nav a{text-decoration:none}html.gt2-new-ui .gt2-nav .gt2-nav-left{display:flex}html.gt2-new-ui .gt2-nav .gt2-nav-item{align-items:center;border-bottom:3px solid transparent;box-sizing:border-box;color:var(--color-gray-light);display:inline-flex;font-size:13px;font-weight:700;gap:6px;padding:3px 12px 0;position:relative;transition:color .15s ease-in-out,border-color .15s ease-in-out}html.gt2-new-ui .gt2-nav .gt2-nav-item.active,html.gt2-new-ui .gt2-nav .gt2-nav-item:hover{border-bottom-color:var(--color-accent);color:var(--color-accent)}html.gt2-new-ui .gt2-nav .gt2-nav-badge{background-color:var(--color-accent);border:2px solid var(--color-navbar);border-radius:9px;color:var(--color-text-2);font-size:11px;left:22px;line-height:14px;min-width:14px;padding:0 3px;position:absolute;text-align:center;top:6px}html.gt2-new-ui .gt2-nav .gt2-nav-badge:empty{display:none}html.gt2-new-ui .gt2-nav .gt2-nav-center{left:50%;position:absolute;top:50%;transform:translate(-50%,-50%)}html.gt2-new-ui .gt2-nav .gt2-nav-center a{color:var(--color-blue);display:flex}html.gt2-new-ui .gt2-nav .gt2-nav-center svg{height:24px;width:24px}html.gt2-new-ui .gt2-nav .gt2-nav-right{align-items:center;display:flex;gap:10px;position:relative}html.gt2-new-ui .gt2-nav .gt2-search{align-items:center;background-color:var(--color-elem-sel);border:1px solid var(--color-gray-dark);border-radius:21px;color:var(--color-gray-light);display:flex;gap:6px;height:32px;padding:0 12px;transition:border-color .2s ease-in-out;width:220px}html.gt2-new-ui .gt2-nav .gt2-search svg{flex-shrink:0;height:16px;width:16px}html.gt2-new-ui .gt2-nav .gt2-search input{background:none;border:0;color:var(--color-text);flex:1;font-size:14px;min-width:0;outline:none}html.gt2-new-ui .gt2-nav .gt2-search:focus-within{border-color:var(--color-accent)}html.gt2-new-ui .gt2-nav .gt2-nav-account{background:none;border:0;cursor:pointer;height:32px;padding:0;width:32px}html.gt2-new-ui .gt2-nav .gt2-nav-account img{border-radius:50%;height:32px;width:32px}html.gt2-new-ui .gt2-nav .gt2-nav-compose{background-color:var(--color-accent);border-radius:21px;color:var(--color-text-2);font-size:14px;font-weight:700;line-height:32px;padding:0 14px;white-space:nowrap}html.gt2-new-ui .gt2-nav .gt2-nav-compose:hover{filter:brightness(.9)}html.gt2-new-ui .gt2-nav .gt2-nav-dropdown{background-color:var(--color-elem);border:1px solid var(--color-gray-dark);border-radius:4px;box-shadow:0 3px 8px var(--color-shadow);display:flex;flex-direction:column;min-width:200px;padding:6px 0;position:absolute;right:0;top:42px}html.gt2-new-ui .gt2-nav .gt2-nav-dropdown[hidden]{display:none}html.gt2-new-ui .gt2-nav .gt2-nav-dropdown a{color:var(--color-text);font-size:14px;padding:6px 16px}html.gt2-new-ui .gt2-nav .gt2-nav-dropdown a:hover{background-color:var(--color-accent);color:var(--color-text-2)}html.gt2-new-ui .gt2-nav .gt2-nav-dropdown hr{border:0;border-top:1px solid var(--color-gray-dark);margin:6px 0;width:100%}@media (max-width:1000px){html.gt2-new-ui .gt2-nav .gt2-nav-label{display:none}html.gt2-new-ui .gt2-nav .gt2-search{width:160px}}html.gt2-new-ui[data-gt2-opening-settings] [role=menu]:has(a[href=\"/settings\"]){visibility:hidden!important}html.gt2-new-ui body{--gt2-sidebar-width:350px}html.gt2-new-ui body.gt2-opt-small-sidebars{--gt2-sidebar-width:290px}html.gt2-new-ui body.gt2-opt-wider-main,html.gt2-new-ui body.gt2-opt-wider-main [data-app-frame]{--x-main-column-width:var(--gt2-main-width)!important;--x-timeline-max-width:var(--gt2-main-width)!important}html.gt2-new-ui body:not(.gt2-opt-sticky-sidebars) :is(aside .sticky,.gt2-left-sidebar-inner){position:static!important}html.gt2-new-ui body:not(.gt2-opt-sticky-sidebars) aside div:has(+.sticky){display:none!important}html.gt2-new-ui,html.gt2-new-ui body{background-color:var(--color-bg)!important}html.gt2-new-ui [data-app-frame]{padding-top:56px}html.gt2-new-ui [data-app-frame-nav]{display:none!important}html.gt2-new-ui:not([data-gt2-page=messages]) [data-app-frame]>div{grid-template-columns:0 auto!important;justify-content:center}@media (min-width:1350px){html.gt2-new-ui:not([data-gt2-page=messages]) [data-app-frame]>div:where(body:not(.gt2-opt-left-sidebar-only) *){-moz-column-gap:10px;column-gap:10px;grid-template-columns:var(--gt2-sidebar-width) auto!important}}@media (min-width:1230px) and (max-width:1349.98px){html.gt2-new-ui:not([data-gt2-page=messages]) [data-app-frame]>div:is(body.gt2-opt-small-sidebars:not(.gt2-opt-left-sidebar-only) *){-moz-column-gap:10px;column-gap:10px;grid-template-columns:var(--gt2-sidebar-width) auto!important}}@media (min-width:1350px){html.gt2-new-ui:not([data-gt2-page=messages]) [data-app-frame]:where(body:not(.gt2-opt-left-sidebar-only) *){max-width:none!important}}@media (min-width:1230px) and (max-width:1349.98px){html.gt2-new-ui:not([data-gt2-page=messages]) [data-app-frame]:is(body.gt2-opt-small-sidebars:not(.gt2-opt-left-sidebar-only) *){max-width:none!important}}html.gt2-new-ui:not([data-gt2-page=messages]) [data-app-frame]>div>.col-start-2{-moz-column-gap:10px;column-gap:10px}@media (min-width:1024px){html.gt2-new-ui:not([data-gt2-page=messages]) [data-app-frame]>div>.col-start-2{grid-template-columns:var(--x-main-column-width) var(--gt2-sidebar-width)!important}}html.gt2-new-ui:not([data-gt2-page=messages]) main{background-color:var(--color-elem);border:1px solid var(--color-gray-dark)!important;border-radius:4px;overflow:clip}html.gt2-new-ui[data-gt2-page=messages] [data-app-frame]>div{-moz-column-gap:0!important;column-gap:0!important;grid-template-columns:0 minmax(0,1fr)!important}html.gt2-new-ui[data-gt2-page=messages] .gt2-left-sidebar{display:none!important}html.gt2-new-ui[data-gt2-page=messages] [data-app-frame]{--x-page-height:calc(100dvh - 56px)!important}html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .h-dvh,html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .h-screen,html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .h-svh{height:calc(100dvh - 56px)!important}html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .min-h-dvh,html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .min-h-screen,html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .min-h-svh{min-height:calc(100dvh - 56px)!important}html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .max-h-dvh,html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .max-h-screen,html.gt2-new-ui[data-gt2-page=messages] [data-app-frame] .max-h-svh{max-height:calc(100dvh - 56px)!important}html.gt2-new-ui [data-page-header]{top:46px!important}html.gt2-new-ui aside .sticky{--sidebar-pad:0px;padding-top:0;top:56px!important}html.gt2-new-ui aside .sticky>div:first-child:has(input){display:none}html.gt2-new-ui aside .sticky>section:has(a[href^=\"/i/premium_sign_up\"]){display:none}html.gt2-new-ui aside section{background-color:var(--color-elem);background-image:none;border-color:var(--color-gray-dark);border-radius:4px}@media (min-width:1350px){html.gt2-new-ui body.gt2-opt-left-trends aside .sticky>section:has(a[href^=\"/explore\"]):where(body:not(.gt2-opt-left-sidebar-only) *){display:none}}@media (min-width:1230px) and (max-width:1349.98px){html.gt2-new-ui body.gt2-opt-left-trends aside .sticky>section:has(a[href^=\"/explore\"]):is(body.gt2-opt-small-sidebars:not(.gt2-opt-left-sidebar-only) *){display:none}}html.gt2-new-ui body.gt2-opt-hide-trends aside .sticky>section:has(a[href^=\"/explore\"]){display:none}html.gt2-new-ui [data-page-header] [role=tab]{color:var(--color-gray)!important;font-weight:500!important}html.gt2-new-ui [data-page-header] [role=tab] *{color:inherit!important;font-weight:inherit!important}html.gt2-new-ui [data-page-header] [role=tab][aria-selected=true]{color:var(--color-text)!important;font-weight:700!important}html.gt2-new-ui [role=tab]>span.relative{position:static!important}html.gt2-new-ui [role=tab] span.bottom-0.origin-left{background-color:var(--color-accent)!important;border-radius:0!important;height:4px!important}html.gt2-new-ui:not([data-gt2-page=home]) [data-app-frame] [role=tab][aria-selected=true]{color:var(--color-accent)!important;font-weight:700!important}html.gt2-new-ui:not([data-gt2-page=home]) [data-app-frame] [role=tab][aria-selected=true] *{color:inherit!important;font-weight:inherit!important}html.gt2-new-ui .gt2-left-sidebar :is(h1,h2),html.gt2-new-ui aside :is(h1,h2){font-weight:800!important}html.gt2-new-ui .gt2-left-sidebar :is(h1,h2).text-headline2,html.gt2-new-ui aside :is(h1,h2).text-headline2{font-size:20px!important;line-height:24px!important}html.gt2-new-ui .gt2-left-sidebar .font-medium.text-primary:not(h1,h2),html.gt2-new-ui aside .font-medium.text-primary:not(h1,h2){font-weight:700!important}html.gt2-new-ui body.gt2-opt-hide-grok-chat-buttons [data-slot=xds-dock-window][data-closed]{display:none!important}html.gt2-new-ui .gt2-left-sidebar{display:none;grid-column:1;grid-row:1}@media (min-width:1350px){html.gt2-new-ui .gt2-left-sidebar:where(body:not(.gt2-opt-left-sidebar-only) *){display:block}}@media (min-width:1230px) and (max-width:1349.98px){html.gt2-new-ui .gt2-left-sidebar:is(body.gt2-opt-small-sidebars:not(.gt2-opt-left-sidebar-only) *){display:block}}html.gt2-new-ui .gt2-left-sidebar.gt2-in-right-sidebar{display:block}html.gt2-new-ui .gt2-left-sidebar.gt2-in-right-sidebar .gt2-left-sidebar-inner{position:static}html.gt2-new-ui .gt2-left-sidebar.gt2-in-right-sidebar .gt2-left-trends{display:none}html.gt2-new-ui .gt2-left-sidebar .gt2-dashboard-profile a{color:inherit;text-decoration:none}html.gt2-new-ui .gt2-left-sidebar .gt2-left-sidebar-inner{display:flex;flex-direction:column;gap:10px;position:sticky;top:56px}html.gt2-new-ui .gt2-left-sidebar .gt2-dashboard-profile{background-color:var(--color-elem);border:1px solid var(--color-gray-dark);border-radius:4px;color:var(--color-text);font-family:var(--font-family,inherit);overflow:hidden}html.gt2-new-ui .gt2-left-sidebar .gt2-left-trends[hidden]{display:none}html.gt2-new-ui .gt2-left-sidebar .gt2-left-trends [data-navigation-stop]{border-radius:0;border-top:1px solid var(--color-gray-dark)}html.gt2-new-ui .gt2-left-sidebar .gt2-left-trends>section{background-color:var(--color-elem);background-image:none;border:1px solid var(--color-gray-dark);border-radius:4px;overflow:hidden}html.gt2-new-ui .gt2-left-sidebar .gt2-banner{background-color:var(--color-accent);background-position:50%;background-size:cover;display:block;height:95px}html.gt2-new-ui .gt2-left-sidebar .gt2-dashboard-profile-body{padding:0 12px 12px;position:relative}html.gt2-new-ui .gt2-left-sidebar .gt2-avatar{left:12px;position:absolute;top:-36px}html.gt2-new-ui .gt2-left-sidebar .gt2-avatar img{background-color:var(--color-elem);border:2px solid var(--color-elem);border-radius:50%;display:block;height:72px;width:72px}html.gt2-new-ui .gt2-left-sidebar .gt2-user{display:flex;flex-direction:column;margin-left:86px;margin-right:30px;min-height:44px;padding-top:6px}html.gt2-new-ui .gt2-left-sidebar .gt2-user .gt2-name{font-size:18px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html.gt2-new-ui .gt2-left-sidebar .gt2-user .gt2-name:hover{text-decoration:underline}html.gt2-new-ui .gt2-left-sidebar .gt2-user .gt2-screenname{color:var(--color-gray);font-size:14px}html.gt2-new-ui .gt2-left-sidebar .gt2-stats{display:flex;gap:18px;margin-top:10px}html.gt2-new-ui .gt2-left-sidebar .gt2-stats a{display:flex;flex-direction:column}html.gt2-new-ui .gt2-left-sidebar .gt2-stats .gt2-stats-label{color:var(--color-gray);font-size:11px;font-weight:700}html.gt2-new-ui .gt2-left-sidebar .gt2-stats .gt2-stats-value{color:var(--color-accent);font-size:18px;font-weight:700}html.gt2-new-ui .gt2-left-sidebar .gt2-stats a:hover .gt2-stats-label,html.gt2-new-ui .gt2-left-sidebar .gt2-stats a:hover .gt2-stats-value{color:var(--color-accent)}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice{background-color:var(--color-elem);border:1px solid var(--color-gray-dark);border-radius:4px;color:var(--color-text);font-family:var(--font-family,inherit)}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice[hidden]{display:none}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-header{align-items:center;border-bottom:1px solid var(--color-gray-dark);display:flex;font-size:18px;font-weight:700;justify-content:space-between;padding:8px 12px}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-close{background:none;border:0;border-radius:50%;color:var(--color-accent);cursor:pointer;display:flex;padding:4px}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-close svg{fill:currentColor;height:18px;width:18px}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-close:hover{background-color:rgba(var(--color-raw-accent),.1)}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-content{align-items:center;display:flex;font-size:14px;gap:8px;padding:10px 12px}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-content>svg{background-color:var(--color-green);border-radius:50%;fill:#fff;flex-shrink:0;height:20px;padding:5px;width:20px}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-content a{color:var(--color-accent);text-decoration:none}html.gt2-new-ui .gt2-left-sidebar .gt2-update-notice .gt2-sidebar-notice-content a:hover{text-decoration:underline}html.gt2-new-ui[data-gt2-trends-title] :is(.gt2-left-trends,aside .sticky>section:has(a[href^=\"/explore\"])) h2{font-size:0!important}html.gt2-new-ui[data-gt2-trends-title] :is(.gt2-left-trends,aside .sticky>section:has(a[href^=\"/explore\"])) h2:before{content:var(--gt2-trends-title);font-size:20px}html.gt2-new-ui aside .sticky>section:has(a[href^=\"/explore\"]) [data-navigation-stop]{border-radius:0;border-top:1px solid var(--color-gray-dark)}html.gt2-new-ui .gt2-left-sidebar .gt2-dashboard-profile-body .gt2-toggle-acc-switcher-dropdown{align-items:center;background:none;border:0;border-radius:50%;color:var(--color-gray);cursor:pointer;display:flex;height:34px;justify-content:center;padding:0;position:absolute;right:8px;top:8px;width:34px}html.gt2-new-ui .gt2-left-sidebar .gt2-dashboard-profile-body .gt2-toggle-acc-switcher-dropdown svg{fill:currentColor;height:18.75px;width:18.75px}html.gt2-new-ui .gt2-left-sidebar .gt2-dashboard-profile-body .gt2-toggle-acc-switcher-dropdown:hover{background-color:rgba(var(--color-raw-accent),.1);color:var(--color-accent)}html.gt2-new-ui [data-gt2-acc-switcher]{bottom:auto!important;left:var(--gt2-acc-switcher-left)!important;right:auto!important;top:var(--gt2-acc-switcher-top)!important;transform:none!important}html.gt2-new-ui[data-gt2-page=profile]:has(main div.items-start h1) .gt2-dashboard-profile{display:none}html.gt2-new-ui nav:has(a[href*=\"/tos\"]):not(.gt2-nav)>*{height:14px;min-height:0}html.gt2-new-ui nav:has(a[href*=\"/tos\"]):not(.gt2-nav)>:last-child,html.gt2-new-ui nav:has(a[href*=\"/tos\"]):not(.gt2-nav)>button{line-height:14px}@media (min-width:1024px){html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only [data-app-frame]>div>.col-start-2:has(>aside){grid-template-columns:var(--gt2-sidebar-width) var(--x-main-column-width)!important}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only [data-app-frame]>div>.col-start-2:has(>aside)>main{grid-column:2;grid-row:1}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only [data-app-frame]>div>.col-start-2:has(>aside)>aside{grid-column:1;grid-row:1}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only.gt2-opt-sticky-sidebars aside .sticky{--gt2-sidebar-top:56px;max-height:calc(100dvh - var(--gt2-sidebar-top));overflow-x:hidden;overflow-y:auto;scrollbar-width:none}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only.gt2-opt-sticky-sidebars:is([data-gt2-legacy-profile] *) aside .sticky{--gt2-sidebar-top:116px}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only.gt2-opt-left-trends aside .sticky>.gt2-left-sidebar{order:-2}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only.gt2-opt-left-trends aside .sticky>section:has(a[href^=\"/explore\"]){order:-1}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left{left:var(--gt2-content-left)}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{left:calc(var(--gt2-content-left) + var(--gt2-sidebar-width) + 10px)}html.gt2-new-ui:not([data-gt2-page=messages]) body.gt2-opt-left-sidebar-only .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right{right:calc(100% - var(--gt2-content-left) - var(--gt2-sidebar-width) - 10px - var(--gt2-main-width))}}html.gt2-new-ui main article [data-anchor-to-hovered-child] .font-semibold{font-weight:700!important}html.gt2-new-ui main article .text-primary{color:var(--color-text)!important}html.gt2-new-ui main article .text-secondary{color:var(--color-gray)!important}html.gt2-new-ui main [data-href] .text-body.font-medium.text-primary,html.gt2-new-ui main [data-href] .text-body.font-semibold{font-weight:700!important}html.gt2-new-ui main .text-headline1.font-semibold,html.gt2-new-ui main .text-headline1.font-semibold *{font-weight:800!important}html.gt2-new-ui main li>div.isolate{border-bottom-color:var(--color-gray-dark)!important}html.gt2-new-ui main [data-slot=embedded-tweet-frame]{border-color:var(--color-gray-dark-2)!important}html.gt2-new-ui main [data-composer] div:has(>textarea)>*{font-size:20px!important;line-height:24px!important}html.gt2-new-ui main [data-composer] button[data-slot=xds-button]:not(:has(svg)){font-weight:700!important}html.gt2-new-ui main [data-composer] button[data-slot=xds-button]:not(:has(svg)):disabled{opacity:.5!important}html.gt2-new-ui body.gt2-opt-bigger-previews main article [style*=\"--single-media-max-width\"]:has(a[data-engagement-action=media] img):not([data-slot=embedded-tweet-frame] *){max-width:none!important}html.gt2-new-ui body.gt2-opt-tweet-icons-pull-left main article [role=group]:has(>[data-engagement-action]){justify-content:flex-start!important}html.gt2-new-ui body.gt2-opt-tweet-icons-pull-left main article [role=group]:has(>[data-engagement-action])>*{flex:0 0 auto!important;margin-right:20px}html.gt2-new-ui body.gt2-opt-tweet-icons-pull-left main article [role=group]:has(>[data-engagement-action])>:last-child{margin-right:0}html.gt2-new-ui body.gt2-opt-hide-tweet-grok-icon article :is(button,a):is([aria-label*=grok i],:has(use[href*=grok i])),html.gt2-new-ui body.gt2-opt-hide-tweet-grok-icon article [role=group]:has(>[data-engagement-action])>:not([data-engagement-action]):has(:is(button,a)[aria-label*=grok i],:is(button,a) use[href*=grok i]){display:none!important}html.gt2-new-ui body.gt2-opt-hide-more-tweets main li[data-gt2-more-tweets]{height:1px!important;overflow:hidden!important;visibility:hidden!important}html.gt2-new-ui body.gt2-opt-hide-translate-tweet-button main article div.gap-1:has(>span:first-child>svg):has(>span:first-child+button:last-child>span.text-brand):not([data-gt2-show-translate-button] *),html.gt2-new-ui body.gt2-opt-hide-translate-tweet-button main article div.gap-1:has(>span:first-child>svg):has(>span:first-child+button:last-child>span.text-brand):not([data-gt2-show-translate-button] *)+button[aria-haspopup=dialog]{display:none!important}html.gt2-new-ui main article div:has(>div.gap-1>span:first-child+button:last-child>span.text-brand){margin-top:-8px;order:1}html.gt2-new-ui main article div:has(>div.gap-1>span:first-child+button:last-child>span.text-brand)+*~*{order:2}html.gt2-new-ui main article div:has(>div.gap-1>span:first-child+button:last-child>span.text-brand)>div.gap-1>span:first-child{display:none}html.gt2-new-ui main article div:has(>div.gap-1>span:first-child+button:last-child>span.text-brand)>div.gap-1>button>span{font-size:0!important}html.gt2-new-ui main article div:has(>div.gap-1>span:first-child+button:last-child>span.text-brand)>div.gap-1>button>span:after{color:var(--color-accent);content:var(--gt2-translate-tweet-label);font-size:13px}html.gt2-new-ui body:not(.gt2-opt-hide-translate-tweet-button) [lang]:has(+.gt2-translation[data-gt2-translated]){display:none!important}html.gt2-new-ui .gt2-translation{font-size:15px}html.gt2-new-ui .gt2-translation:is(body.gt2-opt-hide-translate-tweet-button *){display:none}html.gt2-new-ui .gt2-translation .gt2-translate-tweet{background:none;border:0;color:var(--color-accent);cursor:pointer;display:block;font-size:13px;margin-top:5px;padding:0;text-align:start}html.gt2-new-ui .gt2-translation .gt2-translate-tweet[hidden]{display:none}html.gt2-new-ui .gt2-translation .gt2-translate-tweet:hover{text-decoration-line:underline}html.gt2-new-ui .gt2-translation .gt2-translate-tweet.gt2-loading{cursor:progress;opacity:.5}html.gt2-new-ui .gt2-translation .gt2-translated-tweet-info{align-items:center;color:var(--color-gray);display:flex;font-size:13px;gap:4px;line-height:16px;min-height:20px}html.gt2-new-ui .gt2-translation .gt2-translated-tweet-info[hidden]{display:none}html.gt2-new-ui .gt2-translation .gt2-translated-tweet-info svg{fill:currentColor;flex-shrink:0;height:16px;width:16px}html.gt2-new-ui .gt2-translation .gt2-translated-tweet-info .gt2-show-original{background:none;border:0;color:var(--color-accent);cursor:pointer;font:inherit;padding:0}html.gt2-new-ui .gt2-translation .gt2-translated-tweet-info .gt2-show-original:hover{text-decoration-line:underline}html.gt2-new-ui .gt2-translation .gt2-translated-tweet{color:var(--color-text);overflow-wrap:anywhere;white-space:pre-line}html.gt2-new-ui .gt2-translation .gt2-translated-tweet a{color:var(--color-accent)}html.gt2-new-ui .gt2-translation .gt2-translated-tweet a:hover{text-decoration-line:underline}html.gt2-new-ui [data-gt2-show-media]>.blur-2xl{filter:none!important}html.gt2-new-ui [data-gt2-show-media]>.blur-2xl+.absolute{display:none!important}html.gt2-new-ui .gt2-new-ui-settings-panel{--font-increment:0px;background-color:var(--color-elem);font-family:var(--font-family,inherit);inset:64px 0 0;overflow-y:auto;overscroll-behavior:contain;position:absolute;z-index:20}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-hidden{display:none!important}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-back{display:none}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting,html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header,html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-sub-header{background-color:var(--color-elem);box-sizing:border-box;color:var(--color-text)}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting:not(:last-child),html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header:not(:last-child),html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-sub-header:not(:last-child){border-bottom:1px solid var(--color-gray-dark)!important}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header{align-items:center;display:flex;height:53px;padding:0 15px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header .gt2-settings-back{align-items:center;display:flex;display:none;height:1.5em;height:39px;justify-content:center;margin-left:-4px;margin-right:18px;position:absolute;position:relative;width:1.5em;width:39px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header .gt2-settings-back .gt2-icon{color:var(--color-accent);height:1em;width:1em}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header .gt2-settings-back:hover{cursor:pointer}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header .gt2-settings-back:hover .gt2-icon-hover-dummy{opacity:.1}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header .gt2-settings-back svg{height:20px;width:20px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-header,html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-sub-header{font-size:calc(19px + var(--font-increment))!important;font-weight:800}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-sub-header{line-height:1.3135em;padding:10px 15px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-settings-separator{background-color:var(--color-elem-sel);border-bottom:1px solid var(--color-gray-dark)!important;height:8px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting{padding:15px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting>div{display:flex;justify-content:space-between}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle{align-items:center;display:flex;justify-content:center;width:20px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle:not(.gt2-disabled){cursor:pointer}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle:not(.gt2-disabled):hover div:first-child{opacity:.1}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle .gt2-icon-hover-dummy{background-color:var(--color-gray)}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle div:nth-child(2){border:2px solid var(--color-gray);border-radius:4px;box-sizing:border-box;display:flex;height:20px;transition:all .2s ease-in-out;width:20px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle svg{height:auto;opacity:0;fill:#fff}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle.gt2-active div:nth-child(2){background-color:var(--color-accent);border-color:var(--color-accent)}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle.gt2-active svg{opacity:1}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle.gt2-disabled{cursor:not-allowed}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-toggle.gt2-disabled.gt2-active div:nth-child(2){background-color:var(--color-gray-dark);border-color:var(--color-gray-dark)}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-radios{flex-direction:column;margin-top:5px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-radio{align-items:center;cursor:pointer;display:flex;padding:5px 0}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-radio>div{border:2px solid var(--color-gray);border-radius:50%;box-sizing:border-box;flex-shrink:0;height:20px;margin-right:10px;transition:border .1s ease-in-out;width:20px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-radio:focus-visible>div,html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-radio:hover>div{border-color:var(--color-accent)}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-radio.gt2-active>div{border:6px solid var(--color-accent)}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-radio small{color:var(--color-gray-light);display:block;font-size:calc(13px + var(--font-increment))}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-input{backface-visibility:hidden;border:1px solid var(--color-gray-dark-2);border-radius:4px;margin-top:10px;padding:4px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-input:focus-within{border-color:var(--color-accent);box-shadow:var(--color-accent) 0 0 0 1px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-input input{-webkit-appearance:none;-moz-appearance:none;appearance:none;background:transparent;border:unset;color:var(--color-text);font-family:inherit;font-size:calc(20px + var(--font-increment));outline-style:none;width:100%}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-input input[type=number]{-webkit-appearance:auto;-moz-appearance:auto;appearance:auto}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-setting-input[data-setting-name=fontStrokeValue]{align-items:center;width:100px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting>span{color:var(--color-gray-light);display:block;font-size:calc(13px + var(--font-increment));padding-top:10px;white-space:pre-line}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting:last-child{border-bottom:unset}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-settings-multi-selection{margin-top:12.5px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-settings-multi-selection .gt2-settings-selection-header{margin:5px 0 10px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-settings-multi-selection [data-setting-name]{display:flex;flex-direction:column;font-size:calc(13px + var(--font-increment))}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-settings-multi-selection [data-setting-name]:first-child:last-child{flex-grow:1}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-settings-multi-selection [data-setting-name]>div{display:flex;margin-left:auto}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-settings-multi-selection [data-setting-name]>div:not(:last-child){margin-bottom:12.5px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-settings-multi-selection [data-setting-name]>div>span{margin-right:10px}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-color-override-pickr{margin-top:12.5px;opacity:1;visibility:visible;width:auto}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-color-override-pickr,html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-color-override-pickr input{background-color:transparent;border:1px solid var(--color-gray-dark-2);border-radius:4px;box-shadow:unset;color:var(--color-text);font-family:inherit;font-size:calc(15px + var(--font-increment))}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting .gt2-color-override-pickr .pcr-type.active{background-color:var(--color-accent);color:var(--color-text-2)}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting-new-ui-unsupported>div>span{opacity:.5}html.gt2-new-ui .gt2-new-ui-settings-panel .gt2-setting-new-ui-note{color:var(--color-gray,#536471);font-size:13px}html.gt2-new-ui[data-gt2-settings-open] nav a[aria-current=page]:not(.gt2-new-ui-settings-entry){background-color:transparent}html.gt2-new-ui[data-gt2-settings-open] .gt2-new-ui-settings-entry{background-color:var(--color-elem-sel)}html.gt2-new-ui[data-gt2-settings-open] .gt2-new-ui-settings-pane header h2{visibility:hidden}html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-1 main li[data-index]:has(a[href^=\"/i/connect_people\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-3 main li[data-index]:has(a[href^=\"/i/connect_people\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-5 main li[data-index]:has(a[href^=\"/i/connect_people\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-7 main li[data-index]:has(a[href^=\"/i/connect_people\"]){height:1px!important;overflow:hidden!important;visibility:hidden!important}html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-2 main li[data-index]:has(a[href^=\"/i/topics/picker\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-3 main li[data-index]:has(a[href^=\"/i/topics/picker\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-6 main li[data-index]:has(a[href^=\"/i/topics/picker\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-7 main li[data-index]:has(a[href^=\"/i/topics/picker\"]){height:1px!important;overflow:hidden!important;visibility:hidden!important}html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-4 main li[data-index]:has(a[href^=\"/i/lists/suggested\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-5 main li[data-index]:has(a[href^=\"/i/lists/suggested\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-6 main li[data-index]:has(a[href^=\"/i/lists/suggested\"]),html.gt2-new-ui:not([data-gt2-page=profile]) body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-timeline-sel-7 main li[data-index]:has(a[href^=\"/i/lists/suggested\"]){height:1px!important;overflow:hidden!important;visibility:hidden!important}html.gt2-new-ui[data-gt2-page=profile] body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-profile-sel-1 main li[data-index]:has(a[href^=\"/i/connect_people\"]){height:1px!important;overflow:hidden!important;visibility:hidden!important}html.gt2-new-ui body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-sidebar-sel-1 aside section:has([data-who-to-follow]),html.gt2-new-ui body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-sidebar-sel-3 aside section:has([data-who-to-follow]){display:none!important}html.gt2-new-ui body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-sidebar-sel-2 aside section:has(a[href^=\"/i/topics/\"]),html.gt2-new-ui body.gt2-opt-hide-follow-suggestions.gt2-opt-hide-follow-suggestions-sidebar-sel-3 aside section:has(a[href^=\"/i/topics/\"]){display:none!important}html.gt2-new-ui body.gt2-opt-hide-ads main li[data-index]:is([data-gt2-ad],:has([data-icon^=icon-promoted])){height:1px!important;overflow:hidden!important;visibility:hidden!important}html.gt2-new-ui body.gt2-opt-hide-ads :is(aside,.gt2-left-trends) [data-href]:is([data-gt2-ad],:has([data-icon^=icon-promoted])),html.gt2-new-ui body.gt2-opt-hide-ads aside .sticky>[role=complementary],html.gt2-new-ui body.gt2-opt-hide-ads main li[data-index] [data-gt2-ad]{display:none!important}html.gt2-new-ui[data-gt2-closing-paywall] [data-base-ui-portal]:has([data-slot=xds-modal-viewport]){display:none!important}html.gt2-new-ui body.gt2-opt-hide-relevant-people:is(.gt2-opt-hide-relevant-people-sel-1,.gt2-opt-hide-relevant-people-sel-3) main li[data-index][data-gt2-relevant-people]{height:1px!important;overflow:hidden!important;visibility:hidden!important}html.gt2-new-ui body.gt2-opt-hide-relevant-people:is(.gt2-opt-hide-relevant-people-sel-2,.gt2-opt-hide-relevant-people-sel-3) aside section:has([data-href] a[tabindex=\"-1\"]>span[dir=ltr]):not(:has([data-who-to-follow])){display:none!important}@font-face{font-family:Rosetta;src:url(https://abs.twimg.com/a/1496201771/font/rosetta-icons-Regular.woff)}@font-face{font-family:Edge;src:url(https://abs.twimg.com/a/1569889127/font/edge-icons-Regular.woff)}.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f147\";font-family:Rosetta;font-size:19px;-webkit-text-stroke-width:0;padding:7px 8.82px 7.75px}.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child,.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f147\";font-family:Rosetta;font-size:25px;-webkit-text-stroke-width:0;padding:8.5px 8px 10px}.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>svg,.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-favorite-likes [data-testid$=like]:hover>div:first-child>div:first-child>div{background-color:rgba(var(--color-raw-yellow),.1)!important}.gt2-opt-favorite-likes [data-testid=like]:hover>div:first-child,.gt2-opt-favorite-likes [data-testid=unlike]>div:first-child{color:var(--color-yellow)!important}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f148\";font-family:Rosetta;font-size:19px;-webkit-text-stroke-width:0;padding:7px 9.18px 7.75px}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child,.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f148\";font-family:Rosetta;font-size:24px;-webkit-text-stroke-width:0;padding:8.5px 8.9px 10px}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>svg,.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>div:first-child:before{content:\"\\f151\";font-family:Rosetta;font-size:16.5px;-webkit-text-stroke-width:0;padding:7px 9.16px 7.75px}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>div:first-child,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>div:first-child:before{content:\"\\f151\";font-family:Rosetta;font-size:20px;-webkit-text-stroke-width:0;padding:8.5px 9.3px 10px}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>svg,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>div:first-child,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>div:first-child:before{content:\"\\f152\";font-family:Rosetta;font-size:20px;-webkit-text-stroke-width:0;padding:8.5px 6.8px 10px}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>svg,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>div:first-child:before{content:\"\\f152\";font-family:Rosetta;font-size:16.5px;-webkit-text-stroke-width:0;padding:7px 7.12px 7.75px}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>div:first-child:before{content:\"\\f196\";font-family:Rosetta;font-size:16.5px;-webkit-text-stroke-width:0;padding:7px 9.7px 7.75px}.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>svg{display:none}html.gt2-new-ui body.gt2-opt-favorite-likes [data-engagement-action=like] button>span>:is(svg,:has(svg)){display:none!important}html.gt2-new-ui body.gt2-opt-favorite-likes [data-engagement-action=like] button>span:after{content:\"\\f147\";display:block;flex-shrink:0;font-family:Rosetta;font-size:19px;height:19px;order:-1;width:19px;-webkit-text-stroke-width:0;line-height:19px;text-align:center}html.gt2-new-ui body.gt2-opt-favorite-likes [data-engagement-action=like] button>span:before{background-color:rgba(var(--color-raw-yellow),.1)!important}html.gt2-new-ui body.gt2-opt-favorite-likes [data-engagement-action=like] button:is(:hover,[aria-pressed=true])>span:after{color:var(--color-yellow)}html.gt2-new-ui body.gt2-opt-favorite-likes [data-engagement-action=like] button:is(:hover,[aria-pressed=true])>span>span,html.gt2-new-ui body.gt2-opt-favorite-likes [data-engagement-action=like] button:is(:hover,[aria-pressed=true])>span>span *{color:var(--color-yellow)!important}html.gt2-new-ui body.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-engagement-action=like] button>span.x-engagement-pill>:is(svg,:has(svg)){display:none!important}html.gt2-new-ui body.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-engagement-action=like] button>span.x-engagement-pill:after{content:\"\\f148\";display:block;flex-shrink:0;font-family:Rosetta;font-size:19px;height:19px;order:-1;width:19px;-webkit-text-stroke-width:0;line-height:19px;text-align:center}html.gt2-new-ui body.gt2-opt-rosetta-icons [data-engagement-action=reply] button>span.x-engagement-pill>:is(svg,:has(svg)){display:none!important}html.gt2-new-ui body.gt2-opt-rosetta-icons [data-engagement-action=reply] button>span.x-engagement-pill:after{content:\"\\f151\";display:block;flex-shrink:0;font-family:Rosetta;font-size:16.5px;height:19px;order:-1;width:19px;-webkit-text-stroke-width:0;line-height:19px;text-align:center}html.gt2-new-ui body.gt2-opt-rosetta-icons [data-engagement-action=retweet] button>span.x-engagement-pill>:is(svg,:has(svg)){display:none!important}html.gt2-new-ui body.gt2-opt-rosetta-icons [data-engagement-action=retweet] button>span.x-engagement-pill:after{content:\"\\f152\";display:block;flex-shrink:0;font-family:Rosetta;font-size:16.5px;height:19px;order:-1;width:19px;-webkit-text-stroke-width:0;line-height:19px;text-align:center}html.gt2-new-ui body.gt2-opt-rosetta-icons :is(article,aside) button>span.x-button-slot:has(>svg>use[href=\"#icon-more-dots-hor\"])>:is(svg,:has(svg)){display:none!important}html.gt2-new-ui body.gt2-opt-rosetta-icons :is(article,aside) button>span.x-button-slot:has(>svg>use[href=\"#icon-more-dots-hor\"]):after{content:\"\\f196\";display:block;flex-shrink:0;font-family:Rosetta;font-size:16.5px;height:19px;order:-1;width:19px;-webkit-text-stroke-width:0;line-height:19px;text-align:center}html.gt2-new-ui body.gt2-opt-square-avatars .x-avatar{border-radius:var(--square-avatars-border-radius)!important}html.gt2-new-ui body.gt2-opt-square-avatars :is(a,button,span,div):has(>.x-avatar){border-radius:var(--square-avatars-border-radius)!important}html.gt2-new-ui body.gt2-opt-square-avatars .gt2-dashboard-profile .gt2-avatar img{border-radius:calc(var(--square-avatars-border-radius)*1.15)!important}html.gt2-new-ui{--font-family:var(--x-font-emoji-overrides,\"XEmojiOverrides\"),XEmojiFlags,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Ubuntu,Helvetica Neue,sans-serif,Apple Color Emoji,Noto Color Emoji,Segoe UI Emoji,Twemoji Mozilla,TwitterChirp}html.gt2-new-ui[data-gt2-font=browser]{--font-family:var(--x-font-emoji-overrides,\"XEmojiOverrides\"),XEmojiFlags,sans-serif,Apple Color Emoji,Noto Color Emoji,Segoe UI Emoji,Twemoji Mozilla,TwitterChirp}html.gt2-new-ui[data-gt2-font=custom]{--font-family:var(--x-font-emoji-overrides,\"XEmojiOverrides\"),XEmojiFlags,var(--font-family-custom,system-ui),system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Ubuntu,Helvetica Neue,sans-serif,Apple Color Emoji,Noto Color Emoji,Segoe UI Emoji,Twemoji Mozilla,TwitterChirp}html.gt2-new-ui[data-gt2-font=original]{--font-family:initial}html.gt2-new-ui:not([data-gt2-font=original]) body,html.gt2-new-ui:not([data-gt2-font=original]) body .font-chirp,html.gt2-new-ui:not([data-gt2-font=original]) body [lang]:not(.font-mono,.font-article){font-family:var(--font-family)!important}body.gt2-opt-font-stroke{-webkit-text-stroke-width:var(--font-stroke)}html.gt2-new-ui .gt2-legacy-profile-nav-right .x-button.border-normal:not([aria-label*=\"@\"]),html.gt2-new-ui .x-button[aria-label*=\"@\"][data-base-ui-tooltip-trigger].bg-btn-primary,html.gt2-new-ui[data-gt2-page=profile] main .x-button.border-normal:not([aria-label*=\"@\"],article *){background-color:transparent!important;border-color:var(--color-accent)!important;color:var(--color-accent)!important}html.gt2-new-ui .gt2-legacy-profile-nav-right .x-button.border-normal:not([aria-label*=\"@\"]):hover,html.gt2-new-ui .x-button[aria-label*=\"@\"][data-base-ui-tooltip-trigger].bg-btn-primary:hover,html.gt2-new-ui[data-gt2-page=profile] main .x-button.border-normal:not([aria-label*=\"@\"],article *):hover{background-color:rgba(var(--color-raw-accent),.1)!important}html.gt2-new-ui .x-button[aria-label*=\"@\"][data-base-ui-tooltip-trigger]:not(.bg-btn-primary,:hover){background-color:var(--color-accent)!important;border-color:var(--color-accent)!important;color:#fff!important}html.gt2-new-ui[data-gt2-legacy-profile] [data-gt2-legacy-profile-original]{height:0!important;overflow:hidden!important;pointer-events:none!important;position:absolute!important;visibility:hidden!important}html.gt2-new-ui[data-gt2-legacy-profile] main [data-page-header],html.gt2-new-ui[data-gt2-legacy-profile] main>div>.sticky:first-child{display:none!important}html.gt2-new-ui[data-gt2-legacy-profile] main .sticky:has([role=tablist]){top:106px!important}html.gt2-new-ui[data-gt2-legacy-profile] [data-app-frame]{max-width:none!important;padding-top:46px!important}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-left-sidebar .gt2-left-sidebar-inner,html.gt2-new-ui[data-gt2-legacy-profile] aside .sticky{top:116px!important}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-banner{aspect-ratio:3;background-color:var(--color-gray-dark);flex-shrink:0;overflow:hidden;width:100%}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-banner img{display:block;height:100%;-o-object-fit:cover;object-fit:cover;width:100%}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav{background-color:var(--color-navbar);border-bottom:1px solid rgba(0,0,0,.25);box-sizing:border-box;display:flex;flex-shrink:0;font-family:var(--font-family,inherit);height:60px;justify-content:center;margin-bottom:10px;position:sticky;top:46px;width:100%;z-index:20}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav a{text-decoration:none}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-left,html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-right{align-items:center;display:flex;gap:10px;height:100%;position:absolute}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-left{left:max(10px,(100% - calc(var(--gt2-main-width) + 20px + var(--gt2-sidebar-width)*2))/2);max-width:calc(var(--gt2-sidebar-width) - 20px)}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-right{right:max(10px,(100% - calc(var(--gt2-main-width) + 20px + var(--gt2-sidebar-width)*2))/2)}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-right>*{flex:none!important;width:auto!important}html.gt2-new-ui[data-gt2-legacy-profile]:has(.gt2-in-right-sidebar) .gt2-legacy-profile-nav{--gt2-content-left:max(10px,calc(50% - var(--gt2-main-width)/2 - 5px - var(--gt2-sidebar-width)/2))}html.gt2-new-ui[data-gt2-legacy-profile]:has(.gt2-in-right-sidebar) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left{left:calc(var(--gt2-content-left) + var(--gt2-main-width) + 10px)}html.gt2-new-ui[data-gt2-legacy-profile]:has(.gt2-in-right-sidebar) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{height:100%;left:var(--gt2-content-left);position:absolute}html.gt2-new-ui[data-gt2-legacy-profile]:has(.gt2-in-right-sidebar) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right{right:calc(100% - var(--gt2-content-left) - var(--gt2-main-width))}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-avatar{align-self:flex-end;cursor:pointer;margin-bottom:-40px}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-avatar img{background-color:var(--color-navbar);border:5px solid var(--color-navbar);border-radius:50%;box-sizing:border-box;display:block;height:200px;max-width:none;width:200px}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-avatar img:hover{filter:brightness(.9)}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-avatar.gt2-square img,html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-avatar:is(body.gt2-opt-square-avatars *) img{border-radius:var(--square-avatars-border-radius)}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-name{min-width:0;overflow:hidden}html.gt2-new-ui[data-gt2-legacy-profile]:not([data-gt2-legacy-profile-scrolled]) .gt2-legacy-profile-nav-name{display:none}html.gt2-new-ui[data-gt2-legacy-profile][data-gt2-legacy-profile-scrolled] .gt2-legacy-profile-avatar{align-self:center;margin-bottom:0}html.gt2-new-ui[data-gt2-legacy-profile][data-gt2-legacy-profile-scrolled] .gt2-legacy-profile-avatar img{border-width:0;height:40px;width:40px}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center{display:flex}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center a{border-bottom:3px solid transparent;box-sizing:border-box;color:var(--color-gray-light);cursor:pointer;font-weight:700;height:100%;padding:10px 15px 0;text-align:center}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center a div:first-child{font-size:12px;line-height:16px}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center a div:last-child{font-size:18px;line-height:22px}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center a.gt2-active,html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center a:hover{border-bottom-color:var(--color-accent)}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center a.gt2-active div:last-child,html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-nav-center a:hover div:last-child{color:var(--color-accent)}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-info{color:var(--color-text);display:flex;flex-direction:column;gap:12px;padding:0 10px 10px 0}html.gt2-new-ui[data-gt2-legacy-profile]:not([data-gt2-legacy-profile-scrolled]) .gt2-legacy-profile-info{padding-top:40px}html.gt2-new-ui[data-gt2-legacy-profile] .gt2-legacy-profile-info>.flex-wrap{align-items:flex-start!important;flex-direction:column;gap:4px!important}.gt2-opt-highlight-link-cards [data-gt2-link-card],.gt2-opt-highlight-link-cards [data-gt2-link-card] :not(.rounded-xs){border-radius:0!important}.gt2-opt-highlight-link-cards [data-gt2-link-card]:after{border:2px solid var(--color-accent);content:\"\";inset:0;pointer-events:none;position:absolute;z-index:1}.gt2-opt-highlight-link-cards [data-gt2-link-card-destination],.gt2-opt-highlight-link-cards [data-gt2-link-card-destination] *{color:var(--color-accent)!important;font-size:16px!important;font-weight:700!important;line-height:22px!important}";

	const _logger = new Logger("new-ui");

	/**
	 * Checks whether the page uses the new x.com web app (rolled out since late 2025).
	 *
	 * The new app is server rendered and marks the root element with
	 * `data-app-version`. It no longer has `#react-root`, `#layers` or most
	 * `data-testid` attributes, so the classic code paths do not apply to it.
	 */
	function isNewUi() {
	  return document.documentElement.hasAttribute("data-app-version") || document.querySelector("[data-app-frame]") != null;
	}

	/**
	 * Entry function for the new x.com web app.
	 */
	function initializeNewUi() {
	  _logger.info("new x.com web app detected");
	  const style = GM_addStyle(css_248z);
	  style.classList.add("gt2-style");
	  _logger.debug("added stylesheet");

	  // the app may render the document again after hydration, so restore our changes
	  keepAlive(() => {
	    if (!document.documentElement.classList.contains("gt2-new-ui")) document.documentElement.classList.add("gt2-new-ui");
	    // <html> may be rendered again, which drops our attributes
	    applyClassicTrendsTitle();
	    if (!style.isConnected) {
	      var _document$head;
	      ((_document$head = document.head) !== null && _document$head !== void 0 ? _document$head : document.documentElement).append(style);
	      _logger.debug("restored stylesheet");
	    }
	  });
	  keepAlive(() => {
	    if (document.body && !document.body.classList.contains("gt2-settings")) {
	      Settings.setAllInDom();
	      document.body.classList.add("gt2-settings");
	    }
	  });
	  initializeNewUiColors();
	  initializeFont();
	  keepAlive(applyFont);
	  initializeMainWidth();
	  keepAlive(applyMainWidth);
	  initializeNewUiLocation();
	  initializeNewUiNavbar();
	  initializeNewUiHideAds();
	  initializeNewUiSidebar();
	  initializeNewUiFavicon();
	  initializeNewUiMessages();
	  initializeNewUiProfileMediaRedirect();
	  initializeNewUiLegacyProfile();
	  initializeNewUiSettings();
	  initializeNewUiLatestTweets();
	  initializeNewUiHideMoreTweets();
	  initializeNewUiHideRelevantPeople();
	  onNewUiLocationChange(() => {
	    closePaywallOnLoad();
	  });
	  initializeNewUiTranslation();
	  initializeNewUiHideTranslateButton();
	  initializeNewUiMediaWithContentWarnings();
	  initializeNewUiTcoExpansion();
	  initializeLinkCardHighlight();
	  keepAlive(() => addUiIndicatorToFooter(true));
	}

	(() => {
	  // do not execute on these pages
	  if (!isLoggedIn() && location.pathname == "") return;

	  // the new x.com web app has a different structure, see ./new-ui
	  if (isNewUi()) {
	    initializeNewUi();
	    return;
	  }

	  // add settings to body
	  Settings.setAllInDom();
	  globalLogger.debug("set all settings in the dom");

	  // basic
	  overrideFunctions();
	  initializeLocation();
	  watchForTweets();

	  // styling
	  initializeStyle();

	  // components
	  initializeInlineTranslation();
	  initializeLinkCardHighlight();
	  initializeNavbar();
	  initializeSidebar();
	  applyClassicTrendsTitle();
	  initializeProfile();
	  waitForElements("nav:has(a[href*=\"/tos\"]):not(:has(.gt2-ui-indicator))", () => addUiIndicatorToFooter(false), {
	    waitOnce: false
	  });

	  // handlers
	  addScrollHandler();
	  addResizeHandler();
	  addVisibilityChangeHandler();
	})();

})();

})((function (original) {
    const css = "/*! Pickr 1.9.1 MIT | https://github.com/Simonwep/pickr */.pickr{overflow:visible;position:relative;transform:translateY(0)}.pickr *{-webkit-appearance:none;border:none;box-sizing:border-box;outline:none}.pickr .pcr-button{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 50 50\" stroke=\"%2342445A\" stroke-width=\"5px\" stroke-linecap=\"round\"><path d=\"M45,45L5,5\"></path><path d=\"M45,5L5,45\"></path></svg>') no-repeat 50%;background-size:0;border-radius:.15em;cursor:pointer;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;height:2em;padding:.5em;position:relative;transition:all .3s;width:2em}.pickr .pcr-button:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:.5em;z-index:-1;z-index:auto}.pickr .pcr-button:after,.pickr .pcr-button:before{border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%}.pickr .pcr-button:after{background:var(--pcr-color);transition:background .3s}.pickr .pcr-button.clear{background-size:70%}.pickr .pcr-button.clear:before{opacity:0}.pickr .pcr-button.clear:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px var(--pcr-color)}.pickr .pcr-button.disabled{cursor:not-allowed}.pcr-app *,.pickr *{-webkit-appearance:none;border:none;box-sizing:border-box;outline:none}.pcr-app button.pcr-active,.pcr-app button:focus,.pcr-app input.pcr-active,.pcr-app input:focus,.pickr button.pcr-active,.pickr button:focus,.pickr input.pcr-active,.pickr input:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px var(--pcr-color)}.pcr-app .pcr-palette,.pcr-app .pcr-slider,.pickr .pcr-palette,.pickr .pcr-slider{transition:box-shadow .3s}.pcr-app .pcr-palette:focus,.pcr-app .pcr-slider:focus,.pickr .pcr-palette:focus,.pickr .pcr-slider:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px rgba(0,0,0,.25)}.pcr-app{background:#fff;border-radius:.1em;box-shadow:0 .15em 1.5em 0 rgba(0,0,0,.1),0 0 1em 0 rgba(0,0,0,.03);display:flex;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;left:0;opacity:0;position:fixed;top:0;transition:opacity .3s,visibility 0s .3s;visibility:hidden;z-index:10000}.pcr-app.visible{opacity:1;transition:opacity .3s;visibility:visible}.pcr-app .pcr-swatches{display:flex;flex-wrap:wrap;margin-top:.75em}.pcr-app .pcr-swatches.pcr-last{margin:0}@supports (display:grid){.pcr-app .pcr-swatches{align-items:center;display:grid;grid-template-columns:repeat(auto-fit,1.75em)}}.pcr-app .pcr-swatches>button{background:transparent;border-radius:.15em;cursor:pointer;flex-shrink:0;font-size:1em;height:calc(1.75em - 5px);justify-self:center;margin:2.5px;overflow:hidden;position:relative;transition:all .15s;width:calc(1.75em - 5px);z-index:1}.pcr-app .pcr-swatches>button:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:6px;border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}.pcr-app .pcr-swatches>button:after{background:var(--pcr-color);border:1px solid rgba(0,0,0,.05);border-radius:.15em;box-sizing:border-box;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%}.pcr-app .pcr-swatches>button:hover{filter:brightness(1.05)}.pcr-app .pcr-swatches>button:not(.pcr-active){box-shadow:none}.pcr-app .pcr-interaction{align-items:center;display:flex;flex-wrap:wrap;margin:0 -.2em}.pcr-app .pcr-interaction>*{margin:0 .2em}.pcr-app .pcr-interaction input{background:#f1f3f4;border-radius:.15em;color:#75797e;cursor:pointer;font-size:.75em;letter-spacing:.07em;margin-top:.75em;padding:.45em .5em;text-align:center;transition:all .15s}.pcr-app .pcr-interaction input:hover{filter:brightness(.975)}.pcr-app .pcr-interaction input:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px rgba(66,133,244,.75)}.pcr-app .pcr-interaction .pcr-result{background:#f1f3f4;border-radius:.15em;color:#75797e;cursor:text;flex:1 1 8em;min-width:8em;text-align:left;transition:all .2s}.pcr-app .pcr-interaction .pcr-result::-moz-selection{background:#4285f4;color:#fff}.pcr-app .pcr-interaction .pcr-result::selection{background:#4285f4;color:#fff}.pcr-app .pcr-interaction .pcr-type.active{background:#4285f4;color:#fff}.pcr-app .pcr-interaction .pcr-cancel,.pcr-app .pcr-interaction .pcr-clear,.pcr-app .pcr-interaction .pcr-save{color:#fff;width:auto}.pcr-app .pcr-interaction .pcr-cancel:hover,.pcr-app .pcr-interaction .pcr-clear:hover,.pcr-app .pcr-interaction .pcr-save:hover{filter:brightness(.925)}.pcr-app .pcr-interaction .pcr-save{background:#4285f4}.pcr-app .pcr-interaction .pcr-cancel,.pcr-app .pcr-interaction .pcr-clear{background:#f44250}.pcr-app .pcr-interaction .pcr-cancel:focus,.pcr-app .pcr-interaction .pcr-clear:focus{box-shadow:0 0 0 1px hsla(0,0%,100%,.85),0 0 0 3px rgba(244,66,80,.75)}.pcr-app .pcr-selection .pcr-picker{border:2px solid #fff;border-radius:100%;height:18px;position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:18px}.pcr-app .pcr-selection .pcr-color-chooser,.pcr-app .pcr-selection .pcr-color-opacity,.pcr-app .pcr-selection .pcr-color-palette{cursor:grab;cursor:-webkit-grab;display:flex;flex-direction:column;position:relative;-webkit-user-select:none;-moz-user-select:none;user-select:none}.pcr-app .pcr-selection .pcr-color-chooser:active,.pcr-app .pcr-selection .pcr-color-opacity:active,.pcr-app .pcr-selection .pcr-color-palette:active{cursor:grabbing;cursor:-webkit-grabbing}.pcr-app[data-theme=classic]{max-width:95vw;padding:.8em;width:28.5em}.pcr-app[data-theme=classic] .pcr-selection{display:flex;flex-grow:1;justify-content:space-between}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview{display:flex;flex-direction:column;justify-content:space-between;margin-right:.75em;position:relative;width:2em;z-index:1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:.5em;border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-last-color{border-radius:.15em .15em 0 0;cursor:pointer;z-index:2}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-current-color{border-radius:0 0 .15em .15em}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-current-color,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-preview .pcr-last-color{background:var(--pcr-color);height:50%;width:100%}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-palette{height:8em;width:100%;z-index:1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-palette .pcr-palette{border-radius:.15em;flex-grow:1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-palette .pcr-palette:before{background:url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:.5em;border-radius:.15em;content:\"\";height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity{margin-left:.75em}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser .pcr-picker,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity .pcr-picker{left:50%;transform:translateX(-50%)}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser .pcr-slider,.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity .pcr-slider{border-radius:50em;flex-grow:1;width:8px}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-chooser .pcr-slider{background:linear-gradient(180deg,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.pcr-app[data-theme=classic] .pcr-selection .pcr-color-opacity .pcr-slider{background:linear-gradient(180deg,transparent,#000),url('data:image/svg+xml;utf8, <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2 2\"><path fill=\"white\" d=\"M1,0H2V1H1V0ZM0,1H1V2H0V1Z\"/><path fill=\"gray\" d=\"M0,0H1V1H0V0ZM1,1H2V2H1V1Z\"/></svg>');background-size:100%,50%}body{background-color:var(--color-bg)!important}html[data-minimalscrollbar] body{margin-right:0!important}header{display:none!important}:focus-visible{outline:unset!important}a:hover{text-decoration-thickness:1px}a:not(:hover){text-decoration-line:unset}#layers [role=tooltip]{background-color:#6e767d}[data-testid^=ScrollSnap-].r-orgf3d{display:none}div[data-testid=toast]{bottom:0;position:absolute}h2{font-weight:800!important}h2,h2>div:nth-child(2){line-height:normal!important}h2>div:nth-child(3){align-self:center}html[style*=\"overflow-y: hidden\"] .gt2-nav-center,html[style*=\"overflow: hidden\"] .gt2-nav-center{margin-right:calc(var(--scrollbar-width)/2)}html[style*=\"overflow-y: hidden\"] .gt2-legacy-profile-banner img,html[style*=\"overflow-y: hidden\"] .gt2-legacy-profile-nav-right,html[style*=\"overflow-y: hidden\"] .gt2-nav-right,html[style*=\"overflow: hidden\"] .gt2-legacy-profile-banner img,html[style*=\"overflow: hidden\"] .gt2-legacy-profile-nav-right,html[style*=\"overflow: hidden\"] .gt2-nav-right{padding-right:var(--scrollbar-width)}html[style*=margin-right]{margin-right:unset!important}html[style*=margin-right] main{margin-right:var(--scrollbar-width)}nav [role=tablist] [role=tab]>div{font-weight:700}nav [role=tablist] [role=tab][aria-selected=true] span{color:var(--color-accent)}nav [role=tablist] [role=tab][aria-selected=true]:after{background-color:var(--color-accent);bottom:0;content:\"\";height:4px;position:absolute;width:100%}[data-testid=Dropdown] div{font-size:calc(15px + var(--font-increment));font-weight:400;line-height:normal}main{align-items:center!important}main>div>div{margin:0!important}main>div>div>div div[data-testid=primaryColumn]{border-bottom:1px solid var(--color-gray-dark)!important;height:-moz-fit-content;height:fit-content;margin-bottom:10px}main>div>div>div div[data-testid=primaryColumn]>div>div:first-child{position:relative}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2):not(.gt2-compose-large) [data-testid=toolBar]{display:none}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2):not(.gt2-compose-large)>div,main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2):not(.gt2-compose-large)>div>div:nth-child(2){padding-bottom:0!important}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2):not(.gt2-compose-large)>div>div:nth-child(2)>div>div>div>div>div:nth-child(2),main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2):not(.gt2-compose-large)>div>div>div>div>div>div:nth-child(2){padding-top:0!important}main>div>div>div div[data-testid=primaryColumn]>div .DraftEditor-root{overflow:unset}main>div>div>div div[data-testid=primaryColumn]>div [data-testid$=RichTextInputContainer]{scrollbar-width:none}main>div>div>div div[data-testid=primaryColumn]>div [data-testid=tweet] img{z-index:1}main>div>div>div div[data-testid=primaryColumn]>div [data-testid=tweet]>div>div>div>div:nth-child(3)>div>div:empty{margin:unset}main>div>div>div div[data-testid=primaryColumn]>div [data-testid=cellInnerDiv] [data-gt2-divider-add-ignore] a[href^=\"/i/status/\"]{margin:unset;padding-left:16px}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2)>div>section>div>div{padding-bottom:0!important}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2)>div>section>div>div>div>div:not([class]):nth-last-child(2)>div{border-bottom-width:0}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2)>div>section>div>div>div>div:not([class]):last-child>div{height:-moz-fit-content;height:fit-content}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2)>div>section>div>div>div>div:not([class]):last-child>div>div{height:6.5625rem}main>div>div>div div[data-testid=primaryColumn]>div>div:nth-child(2)>div>section>div>div>div>div:not([class]):last-child>div>div:empty{display:none}main>div>div>div div[data-testid=primaryColumn]>div>div:first-child,main>div>div>div>section{border-bottom:1px solid var(--color-gray-dark)!important;border-top:1px solid var(--color-gray-dark)!important}main>div>div>div>section>div:first-child>div:not([data-testid=emptyState])>div:first-child{border-bottom:1px solid var(--color-gray-dark)!important}main>div>div>div div[data-testid=sidebarColumn]{margin-right:0}main>div>div>div div[data-testid=sidebarColumn]>div{min-height:0!important}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div{margin-bottom:10px}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div[role=progressbar]{background-color:var(--color-elem);border:1px solid var(--color-gray-dark);border-radius:0;padding:20px 0}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar]){padding:0}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info){background-color:var(--color-elem);border:1px solid var(--color-gray-dark);border-radius:0;margin-bottom:11px}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info)>div{min-height:unset}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info):last-child nav{padding:15px}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info):last-child nav>:nth-last-child(2)>div:hover{text-decoration-thickness:1px}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info):last-child nav>:nth-last-child(2)>div:not(:hover){text-decoration-line:unset}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info):empty{display:none}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info) a[href^=\"/i/connect_people\"]{border-radius:unset}main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info) aside>a[href*=\"i/connect_people\"],main>div>div>div div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div:not([role=progressbar])>div>div:not(.gt2-right-sidebar):not(.gt2-legacy-profile-info) aside>ul{border-top:1px solid var(--color-gray-dark)!important}:root{--color-accent:rgb(var(--color-raw-accent));--color-raw-accent:var(--color-raw-accent-override,var(--color-raw-accent-normal));--color-raw-accent-normal:29,161,242;--font-increment:calc(var(--font-size) - 15px);--font-size:14px;--scrollbar-width:17px;--square-avatars-border-radius:10%}@media only screen and (min-width:1350px){body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) main>div,body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) main>div>div>div{width:calc(720px + var(--gt2-main-width))!important}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-legacy-profile-nav-center,body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-legacy-profile-nav-left,body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-nav-left{margin-left:calc((100vw - 718px - var(--gt2-main-width) - var(--scrollbar-width))/2)}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-legacy-profile-nav-right,body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-nav-right{margin-right:calc((100vw - 718px - var(--gt2-main-width) - var(--scrollbar-width))/2)}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-navbar-dropdown{right:calc((100vw - 720px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 - 10px)}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-opt-sticky-sidebars div[data-testid=primaryColumn]{margin-left:360px}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages])))[data-page-type=settings] main section[aria-labelledby=root-header]{margin-left:360px;width:360px}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages])))[data-page-type=settings] main section[aria-labelledby=detail-header]{margin-left:720px}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-not-logged-in.gt2-opt-sticky-sidebars div[data-testid=sidebarColumn]{margin-left:10px}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-not-logged-in:not(.gt2-opt-sticky-sidebars) div[data-testid=primaryColumn]{margin:0 10px}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-not-logged-in:not(.gt2-opt-sticky-sidebars) div[data-testid=sidebarColumn]{margin-left:0}body:not(.gt2-opt-small-sidebars):where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-not-logged-in[data-page-type=settings] main>div>div>div{max-width:calc(710px + var(--gt2-main-width))}}@media only screen and (min-width:1230px){.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) main>div{width:calc(600px + var(--gt2-main-width))!important}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) main>div>div>div{max-width:calc(600px + var(--gt2-main-width))!important;width:calc(600px + var(--gt2-main-width))!important}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-legacy-profile-nav-center,.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-legacy-profile-nav-left,.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-nav-left{margin-left:calc((100vw - 598px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-legacy-profile-nav-right,.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-nav-right{margin-right:calc((100vw - 598px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-navbar-dropdown{right:calc((100vw - 600px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))) .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 - 10px)}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-opt-sticky-sidebars div[data-testid=primaryColumn]{margin-left:300px}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages])))[data-page-type=settings] main section[aria-labelledby=root-header]{margin-left:300px;width:300px}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages])))[data-page-type=settings] main section[aria-labelledby=detail-header]{margin-left:600px}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-not-logged-in.gt2-opt-sticky-sidebars div[data-testid=sidebarColumn]{margin-left:10px}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-not-logged-in:not(.gt2-opt-sticky-sidebars) div[data-testid=primaryColumn]{margin:0 10px}.gt2-opt-small-sidebars:where(:not(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))).gt2-not-logged-in:not(.gt2-opt-sticky-sidebars) div[data-testid=sidebarColumn]{margin-left:0}}@media only screen and (max-width:1350px) and (min-width:1095px){body:not(.gt2-opt-small-sidebars) main>div,body:not(.gt2-opt-small-sidebars) main>div>div>div{width:calc(360px + var(--gt2-main-width))!important}body:not(.gt2-opt-small-sidebars) main>div>div>div{left:0!important}body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav-center,body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav-left,body:not(.gt2-opt-small-sidebars) .gt2-nav-left{margin-left:calc((100vw - 358px - var(--gt2-main-width) - var(--scrollbar-width))/2)}body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav-right,body:not(.gt2-opt-small-sidebars) .gt2-nav-right{margin-right:calc((100vw - 358px - var(--gt2-main-width) - var(--scrollbar-width))/2)}body:not(.gt2-opt-small-sidebars) .gt2-navbar-dropdown{right:calc((100vw - 360px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}body:not(.gt2-opt-small-sidebars) .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 + 180px)}body:not(.gt2-opt-small-sidebars) .gt2-left-sidebar-container{display:none}body:not(.gt2-opt-small-sidebars)[data-page-type=settings] main section[aria-labelledby=root-header]{margin-left:0;width:360px}body:not(.gt2-opt-small-sidebars)[data-page-type=settings] main section[aria-labelledby=detail-header]{margin-left:360px}body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right{padding-right:360px}}@media only screen and (min-width:1350px){body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) main>div{width:calc(360px + var(--gt2-main-width))!important}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) main>div>div>div{left:0!important;width:calc(360px + var(--gt2-main-width))!important}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav-center,body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav-left,body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-nav-left{margin-left:calc((100vw - 358px - var(--gt2-main-width) - var(--scrollbar-width))/2)}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav-right,body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-nav-right{margin-right:calc((100vw - 358px - var(--gt2-main-width) - var(--scrollbar-width))/2)}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-navbar-dropdown{right:calc((100vw - 360px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 + 180px)}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-left-sidebar-container{display:none}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))[data-page-type=settings] main section[aria-labelledby=root-header]{margin-left:0;width:360px}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))[data-page-type=settings] main section[aria-labelledby=detail-header]{margin-left:360px}body:not(.gt2-opt-small-sidebars):where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right{padding-right:360px}}@media only screen and (min-width:1095px) and (max-width:1230px){.gt2-opt-small-sidebars main>div,.gt2-opt-small-sidebars main>div>div>div{width:calc(300px + var(--gt2-main-width))!important}.gt2-opt-small-sidebars main>div>div>div{justify-content:unset!important}.gt2-opt-small-sidebars main>div>div>div div[data-testid=sidebarColumn],.gt2-opt-small-sidebars main>div>div>div div[data-testid=sidebarColumn]>div>div{width:290px}.gt2-opt-small-sidebars .gt2-legacy-profile-nav-center,.gt2-opt-small-sidebars .gt2-legacy-profile-nav-left,.gt2-opt-small-sidebars .gt2-nav-left{margin-left:calc((100vw - 298px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-opt-small-sidebars .gt2-legacy-profile-nav-right,.gt2-opt-small-sidebars .gt2-nav-right{margin-right:calc((100vw - 298px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-opt-small-sidebars .gt2-legacy-profile-nav-right{padding-right:300px}.gt2-opt-small-sidebars .gt2-navbar-dropdown{right:calc((100vw - 300px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}.gt2-opt-small-sidebars .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 + 150px)}.gt2-opt-small-sidebars .gt2-search>div{width:270px!important}.gt2-opt-small-sidebars[data-page-type=settings] main section[aria-labelledby=root-header]{margin-left:0;width:300px}.gt2-opt-small-sidebars[data-page-type=settings] main section[aria-labelledby=detail-header]{margin-left:300px}}@media only screen and (min-width:1230px){.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) main>div{width:calc(300px + var(--gt2-main-width))!important}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) main>div>div>div{justify-content:unset!important;width:calc(300px + var(--gt2-main-width))!important}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) main>div>div>div div[data-testid=sidebarColumn],.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) main>div>div>div div[data-testid=sidebarColumn]>div>div{width:290px}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav-center,.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav-left,.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-nav-left{margin-left:calc((100vw - 298px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav-right,.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-nav-right{margin-right:calc((100vw - 298px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav-right{padding-right:300px}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-navbar-dropdown{right:calc((100vw - 300px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 + 150px)}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-search>div{width:270px!important}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))[data-page-type=settings] main section[aria-labelledby=root-header]{margin-left:0;width:300px}.gt2-opt-small-sidebars:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages]))[data-page-type=settings] main section[aria-labelledby=detail-header]{margin-left:300px}}@media only screen and (min-width:1005px) and (max-width:1095px){main>div,main>div>div>div{width:calc(300px + var(--gt2-main-width))!important}main>div>div>div{justify-content:unset!important}main>div>div>div div[data-testid=sidebarColumn],main>div>div>div div[data-testid=sidebarColumn]>div>div{width:290px}.gt2-legacy-profile-nav-center,.gt2-legacy-profile-nav-left,.gt2-nav-left{margin-left:calc((100vw - 298px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-legacy-profile-nav-right,.gt2-nav-right{margin-right:calc((100vw - 298px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-legacy-profile-nav-right{padding-right:300px}.gt2-navbar-dropdown{right:calc((100vw - 300px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}.gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 + 150px)}.gt2-search>div{width:270px!important}.gt2-dashboard-profile{width:290px!important}.gt2-dashboard-profile .gt2-banner{height:96px!important}.gt2-dashboard-profile .gt2-avatar{height:72px!important;width:72px!important}.gt2-dashboard-profile .gt2-toggle-acc-switcher-dropdown,.gt2-dashboard-profile .gt2-toggle-lo-nightmode{bottom:calc(83px + (var(--font-increment) + 2px)/2)!important}.gt2-dashboard-profile .gt2-user{left:90px!important;top:103px!important}.gt2-dashboard-profile .gt2-user .gt2-name{width:160px!important}body[data-page-type=settings] main section[aria-labelledby=root-header]{margin-left:0;width:300px}body[data-page-type=settings] main section[aria-labelledby=detail-header]{margin-left:300px}}@media only screen and (max-width:1350px) and (min-width:1005px){body:not(.gt2-opt-small-sidebars) div[data-testid=primaryColumn]{margin-right:10px}body:not(.gt2-opt-small-sidebars) .gt2-left-sidebar-container{display:none}body:not(.gt2-opt-small-sidebars) .gt2-settings-back{display:none!important}body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left{padding-left:calc(var(--gt2-main-width) + 10px)}body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{left:0;padding:unset}body:not(.gt2-opt-small-sidebars).gt2-not-logged-in div[data-testid=sidebarColumn]{margin-left:10px}}@media only screen and (max-width:1350px) and (min-width:1005px) and (max-width:1230px){.gt2-opt-small-sidebars div[data-testid=primaryColumn]{margin-right:10px}.gt2-opt-small-sidebars .gt2-left-sidebar-container{display:none}.gt2-opt-small-sidebars .gt2-settings-back{display:none!important}.gt2-opt-small-sidebars .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left{padding-left:calc(var(--gt2-main-width) + 10px)}.gt2-opt-small-sidebars .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{left:0;padding:unset}.gt2-opt-small-sidebars.gt2-not-logged-in div[data-testid=sidebarColumn]{margin-left:10px}}@media only screen and (min-width:1005px){body:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) div[data-testid=primaryColumn]{margin-right:10px}body:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-left-sidebar-container{display:none}body:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-settings-back{display:none!important}body:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left{padding-left:calc(var(--gt2-main-width) + 10px)}body:where(.gt2-opt-left-sidebar-only:not([data-page-type=messages])) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{left:0;padding:unset}}@media only screen and (max-width:1005px){main>div{width:var(--gt2-main-width)!important}main>div>div>div>div:first-child{margin-right:0!important}.gt2-legacy-profile-nav-center,.gt2-legacy-profile-nav-left,.gt2-nav-left{margin-left:calc((100vw - -2px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-legacy-profile-nav-center .gt2-nav-header,.gt2-legacy-profile-nav-left .gt2-nav-header,.gt2-nav-left .gt2-nav-header{display:none}.gt2-legacy-profile-nav-right,.gt2-nav-right{margin-right:calc((100vw - -2px - var(--gt2-main-width) - var(--scrollbar-width))/2)}.gt2-navbar-dropdown{right:calc((100vw - 0px - var(--gt2-main-width) - var(--scrollbar-width))/2)!important}.gt2-left-sidebar-container{display:none}body[data-page-type=settings] main>div>div>div{border-width:1px;flex-grow:0;height:-moz-max-content;height:max-content;margin-bottom:10px}body[data-page-type=settings] main>div>div>div section{margin-bottom:0!important}body[data-page-type=settings] main>div>div>div>div:last-child{margin-bottom:0}body[data-page-type=settings][data-page-pathname^=\"settings/gt2\"] main>div>div>div>div:not(.gt2-left-sidebar){display:none}body[data-page-type=settings] .gt2-settings-back{display:flex!important}.gt2-search-overflow-hider{width:100%!important}.gt2-not-logged-in div[data-testid=sidebarColumn]{display:none}}@media only screen and (min-width:1005px){.gt2-opt-sticky-sidebars:not(.gt2-opt-legacy-profile) .gt2-left-sidebar-container,.gt2-opt-sticky-sidebars:not([data-page-type=profile]) .gt2-left-sidebar-container,body:not(.gt2-opt-sticky-sidebars)[data-page-type=settings] .gt2-left-sidebar-container{height:calc(100vh - 57px);position:fixed!important}body:not(.gt2-not-logged-in) .gt2-nav-left>a[href=\"/explore\"]{display:none!important}}@media only screen and (max-width:705px){body[data-page-pathname-modal^=\"compose/tweet\"] main{margin-top:0!important}body[data-page-pathname-modal^=\"compose/tweet\"] main>div{width:100%!important}body[data-page-pathname-modal^=\"compose/tweet\"] .gt2-nav{display:none}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>div:nth-last-child(2),body[data-page-type=messages] main>div>div>div>div:nth-last-child(2){border-top:1px solid var(--color-gray-dark)!important;position:sticky;top:56px}body[data-page-pathname^=\"i/moment_maker\"] .gt2-search-overflow-hider,body[data-page-type=messages] .gt2-search-overflow-hider{display:block}}@media only screen and (min-width:1005px){body.gt2-opt-left-sidebar-only:not([data-page-type=messages]) div[data-testid=sidebarColumn]{margin-left:0;margin-right:10px;order:-1}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]) div[data-testid=primaryColumn]{margin-left:0;margin-right:0}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left{padding-left:0}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right{padding-right:0}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]):not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{padding-left:360px}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]):not(.gt2-opt-small-sidebars) .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 - 190px)}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]).gt2-opt-small-sidebars .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{padding-left:300px}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]).gt2-opt-small-sidebars .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 - 160px)}}@media only screen and (min-width:1005px) and (max-width:1095px){body.gt2-opt-left-sidebar-only:not([data-page-type=messages]):not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center{padding-left:300px}body.gt2-opt-left-sidebar-only:not([data-page-type=messages]):not(.gt2-opt-small-sidebars) .gt2-search-overflow-hider{right:calc(50% - var(--gt2-main-width)/2 - 160px)}}[data-theme=light]{--color-bg:#e6ecf0;--color-raw-bg:230,236,240;--color-elem:#fff;--color-raw-elem:255,255,255;--color-elem-sel:#f7f9fa;--color-raw-elem-sel:247,249,250;--color-gray:#5b7083;--color-raw-gray:91,112,131;--color-gray-dark:#e6ecf0;--color-raw-gray-dark:230,236,240;--color-gray-dark-2:#c4cfd6;--color-raw-gray-dark-2:196,207,214;--color-gray-light:#657786;--color-raw-gray-light:101,119,134;--color-navbar:#fff;--color-raw-navbar:255,255,255;--color-text:#14171a;--color-raw-text:20,23,26;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:rgba(101,119,134,.15);--color-raw-shadow:101,119,134;--color-backdrop:rgba(0,0,0,.4);--color-raw-backdrop:0,0,0;--color-blue:#1da1f2;--color-raw-blue:29,161,242;--color-green:#17bf63;--color-raw-green:23,191,99;--color-red:#e0245e;--color-raw-red:224,36,94;--color-red-dark:#ca2055;--color-raw-red-dark:202,32,85;--color-yellow:#ffad1f;--color-raw-yellow:255,173,31}[data-theme=dim]{--color-yellow:#ffad1f;--color-raw-yellow:255,173,31;--color-red-dark:#ca2055;--color-raw-red-dark:202,32,85;--color-red:#e0245e;--color-raw-red:224,36,94;--color-green:#17bf63;--color-raw-green:23,191,99;--color-blue:#1da1f2;--color-raw-blue:29,161,242;--color-bg:#10171e;--color-raw-bg:16,23,30;--color-elem:#15202b;--color-raw-elem:21,32,43;--color-elem-sel:#1e2732;--color-raw-elem-sel:30,39,50;--color-gray:#657786;--color-raw-gray:101,119,134;--color-gray-dark:#38444d;--color-raw-gray-dark:56,68,77;--color-gray-dark-2:#3d5466;--color-raw-gray-dark-2:61,84,102;--color-gray-light:#8899a6;--color-raw-gray-light:136,153,166;--color-navbar:#1c2938;--color-raw-navbar:28,41,56;--color-text:#fff;--color-raw-text:255,255,255;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:rgba(136,153,166,.15);--color-raw-shadow:136,153,166;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131}[data-theme=dark]{--color-yellow:#ffad1f;--color-raw-yellow:255,173,31;--color-red-dark:#ca2055;--color-raw-red-dark:202,32,85;--color-red:#e0245e;--color-raw-red:224,36,94;--color-green:#17bf63;--color-raw-green:23,191,99;--color-blue:#1da1f2;--color-raw-blue:29,161,242;--color-bg:#000;--color-raw-bg:0,0,0;--color-elem:#000;--color-raw-elem:0,0,0;--color-elem-sel:#15181c;--color-raw-elem-sel:21,24,28;--color-gray:#657786;--color-raw-gray:101,119,134;--color-gray-dark:#38444d;--color-raw-gray-dark:56,68,77;--color-gray-dark-2:#2f3336;--color-raw-gray-dark-2:47,51,54;--color-gray-light:#6e767d;--color-raw-gray-light:110,118,125;--color-navbar:#15181c;--color-raw-navbar:21,24,28;--color-text:#d9d9d9;--color-raw-text:217,217,217;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:hsla(0,0%,100%,.15);--color-raw-shadow:255,255,255;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131}[data-theme=light-hc]{--color-bg:#e6ecf0;--color-raw-bg:230,236,240;--color-elem:#fff;--color-raw-elem:255,255,255;--color-elem-sel:#f7f9fa;--color-raw-elem-sel:247,249,250;--color-gray:#3b4c5c;--color-raw-gray:59,76,92;--color-gray-dark:#aab8c2;--color-raw-gray-dark:170,184,194;--color-gray-dark-2:#c4cfd6;--color-raw-gray-dark-2:196,207,214;--color-gray-light:#3b4c5c;--color-raw-gray-light:59,76,92;--color-navbar:#fff;--color-raw-navbar:255,255,255;--color-text:#141d26;--color-raw-text:20,29,38;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:rgba(101,119,134,.15);--color-raw-shadow:101,119,134;--color-backdrop:rgba(0,0,0,.4);--color-raw-backdrop:0,0,0;--color-blue:#264a9d;--color-raw-blue:38,74,157;--color-green:#096633;--color-raw-green:9,102,51;--color-red:#9f0c3a;--color-raw-red:159,12,58;--color-red-dark:#a9244e;--color-raw-red-dark:169,36,78;--color-yellow:#79500b;--color-raw-yellow:121,80,11}[data-theme=dim-hc]{--color-bg:#10171e;--color-raw-bg:16,23,30;--color-elem:#15202b;--color-raw-elem:21,32,43;--color-elem-sel:#182430;--color-raw-elem-sel:24,36,48;--color-gray:#b8cbd9;--color-raw-gray:184,203,217;--color-gray-dark:#384458;--color-raw-gray-dark:56,68,88;--color-gray-dark-2:#3d5466;--color-raw-gray-dark-2:61,84,102;--color-gray-light:#b8cbd9;--color-raw-gray-light:184,203,217;--color-navbar:#1c2938;--color-raw-navbar:28,41,56;--color-text:#fff;--color-raw-text:255,255,255;--color-text-2:#0f1419;--color-raw-text-2:15,20,25;--color-shadow:rgba(136,153,166,.15);--color-raw-shadow:136,153,166;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131;--color-blue:#70c8ff;--color-raw-blue:112,200,255;--color-green:#66d397;--color-raw-green:102,211,151;--color-red:#f098b3;--color-raw-red:240,152,179;--color-red-dark:#d889a1;--color-raw-red-dark:216,137,161;--color-yellow:#ffcb70;--color-raw-yellow:255,203,112}[data-theme=dark-hc]{--color-bg:#050505;--color-raw-bg:5,5,5;--color-elem:#050505;--color-raw-elem:5,5,5;--color-elem-sel:#0e1012;--color-raw-elem-sel:14,16,18;--color-gray:#929ca6;--color-raw-gray:146,156,166;--color-gray-dark:#3d4145;--color-raw-gray-dark:61,65,69;--color-gray-dark-2:#2f3336;--color-raw-gray-dark-2:47,51,54;--color-gray-light:#929ca6;--color-raw-gray-light:146,156,166;--color-navbar:#15181c;--color-raw-navbar:21,24,28;--color-text:#fff;--color-raw-text:255,255,255;--color-text-2:#fff;--color-raw-text-2:255,255,255;--color-shadow:hsla(0,0%,100%,.15);--color-raw-shadow:255,255,255;--color-backdrop:rgba(91,112,131,.4);--color-raw-backdrop:91,112,131;--color-text2:#0f1419;--color-raw-text2:15,20,25}div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=reply]:hover>div,div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[role=button]:not([data-testid]):hover>div{color:var(--color-blue)}div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=reply]:hover>div>div>div,div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[role=button]:not([data-testid]):hover>div>div>div{background-color:rgba(var(--color-raw-blue),.1)}div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=retweet]:hover>div>div>div,div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=unretweet]:hover>div>div>div{background-color:rgba(var(--color-raw-green),.1)}div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=retweet]:hover>div,div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=unretweet]>div{color:var(--color-green)}div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=like]:hover>div>div>div,div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=unlike]:hover>div>div>div{background-color:rgba(var(--color-raw-red),.1)}div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=like]:hover>div,div[aria-labelledby=modal-header]>div>div>div:first-child>div:nth-child(2)>div>div div[data-testid=unlike]>div{color:var(--color-red)}body:not(.gt2-opt-rosetta-icons):not(.gt2-opt-edge-icons) div[data-testid=caret]>div>div>div{background-color:var(--color-accent);opacity:0;transition:all .2s ease-in-out}body:not(.gt2-opt-rosetta-icons):not(.gt2-opt-edge-icons) div[data-testid=caret]>div>div>div:hover{opacity:.1}body:not(.gt2-opt-rosetta-icons):not(.gt2-opt-edge-icons) div[data-testid=caret]>div>div>div:hover+svg{background-color:var(--color-accent)}body:not(.gt2-opt-rosetta-icons):not(.gt2-opt-edge-icons) div[data-testid=caret] svg{background-color:var(--color-gray-light);-webkit-mask:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M20.207 8.147a1 1 0 0 0-1.414 0L12 14.94 5.207 8.147a1 1 0 0 0-1.414 1.414l7.5 7.5a.996.996 0 0 0 1.414.001l7.5-7.5a1 1 0 0 0 0-1.413z'/%3E%3C/svg%3E\");mask:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M20.207 8.147a1 1 0 0 0-1.414 0L12 14.94 5.207 8.147a1 1 0 0 0-1.414 1.414l7.5 7.5a.996.996 0 0 0 1.414.001l7.5-7.5a1 1 0 0 0 0-1.413z'/%3E%3C/svg%3E\");pointer-events:none}body:not(.gt2-opt-rosetta-icons):not(.gt2-opt-edge-icons) div[data-testid=caret] svg g{display:none}:is(div,button)[data-testid$=-cancel],:is(div,button)[data-testid$=-follow],:is(div,button)[data-testid=sendDMFromProfile],:is(div,button)[data-testid=userActions],:is(div,button)[data-testid=userActions]~div:not([class])>:is(div,button):not([data-gt2-bell-full-color]),:is(div,button)[id^=topic-follow-button]:not(.r-1ucxkr8),a[href=\"/settings/profile\"],body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button]:not(.r-14lw9ot):not(.r-1ucxkr8),div[data-testid=listCell] :is(div,button)[role=button]{background-color:transparent!important;border-color:var(--color-accent)!important}:is(div,button)[data-testid$=-cancel] span,:is(div,button)[data-testid$=-follow] span,:is(div,button)[data-testid=sendDMFromProfile] span,:is(div,button)[data-testid=userActions] span,:is(div,button)[data-testid=userActions]~div:not([class])>:is(div,button):not([data-gt2-bell-full-color]) span,:is(div,button)[id^=topic-follow-button]:not(.r-1ucxkr8) span,a[href=\"/settings/profile\"] span,body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button]:not(.r-14lw9ot):not(.r-1ucxkr8) span,div[data-testid=listCell] :is(div,button)[role=button] span{line-height:unset!important}:is(div,button)[data-testid$=-cancel] svg g>:not([d^=\"M23.61.15c-.375\"]),:is(div,button)[data-testid$=-cancel]>*,:is(div,button)[data-testid$=-follow] svg g>:not([d^=\"M23.61.15c-.375\"]),:is(div,button)[data-testid$=-follow]>*,:is(div,button)[data-testid=sendDMFromProfile] svg g>:not([d^=\"M23.61.15c-.375\"]),:is(div,button)[data-testid=sendDMFromProfile]>*,:is(div,button)[data-testid=userActions] svg g>:not([d^=\"M23.61.15c-.375\"]),:is(div,button)[data-testid=userActions]>*,:is(div,button)[data-testid=userActions]~div:not([class])>:is(div,button):not([data-gt2-bell-full-color]) svg g>:not([d^=\"M23.61.15c-.375\"]),:is(div,button)[data-testid=userActions]~div:not([class])>:is(div,button):not([data-gt2-bell-full-color])>*,:is(div,button)[id^=topic-follow-button]:not(.r-1ucxkr8) svg g>:not([d^=\"M23.61.15c-.375\"]),:is(div,button)[id^=topic-follow-button]:not(.r-1ucxkr8)>*,a[href=\"/settings/profile\"] svg g>:not([d^=\"M23.61.15c-.375\"]),a[href=\"/settings/profile\"]>*,body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button]:not(.r-14lw9ot):not(.r-1ucxkr8) svg g>:not([d^=\"M23.61.15c-.375\"]),body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button]:not(.r-14lw9ot):not(.r-1ucxkr8)>*,div[data-testid=listCell] :is(div,button)[role=button] svg g>:not([d^=\"M23.61.15c-.375\"]),div[data-testid=listCell] :is(div,button)[role=button]>*{color:var(--color-accent)!important}:is(div,button)[data-testid$=-cancel]:hover,:is(div,button)[data-testid$=-follow]:hover,:is(div,button)[data-testid=sendDMFromProfile]:hover,:is(div,button)[data-testid=userActions]:hover,:is(div,button)[data-testid=userActions]~div:not([class])>:is(div,button):not([data-gt2-bell-full-color]):hover,:is(div,button)[id^=topic-follow-button]:not(.r-1ucxkr8):hover,a[href=\"/settings/profile\"]:hover,body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button]:not(.r-14lw9ot):not(.r-1ucxkr8):hover,div[data-testid=listCell] :is(div,button)[role=button]:hover{background-color:rgba(var(--color-raw-accent),.1)!important}:is(div,button)[data-testid$=-unfollow],body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot{transition-property:border-color,background-color,box-shadow}:is(div,button)[data-testid$=-unfollow] span,body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot span{line-height:unset!important}:is(div,button)[data-testid$=-unfollow]:hover[data-gt2-just-clicked-follow],:is(div,button)[data-testid$=-unfollow]:not(:hover),body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot:hover[data-gt2-just-clicked-follow],body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot:not(:hover){background-color:var(--color-accent)!important;border-color:var(--color-accent)!important}:is(div,button)[data-testid$=-unfollow]:hover[data-gt2-just-clicked-follow]>*,:is(div,button)[data-testid$=-unfollow]:not(:hover)>*,body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot:hover[data-gt2-just-clicked-follow]>*,body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot:not(:hover)>*{color:var(--color-text-2)!important}:is(div,button)[data-testid$=-unfollow]:hover:not([data-gt2-just-clicked-follow]),body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot:hover:not([data-gt2-just-clicked-follow]){background-color:var(--color-red-dark)!important;border-color:var(--color-red-dark)!important}:is(div,button)[data-testid$=-unfollow]:hover:not([data-gt2-just-clicked-follow])>*,body[data-page-pathname*=\"/lists/\"] [data-testid=primaryColumn] section>h1+div>div>div:first-child a~div :is(div,button)[role=button].r-14lw9ot:hover:not([data-gt2-just-clicked-follow])>*{color:var(--color-text-2)!important}[data-gt2-bell-full-color]{background-color:var(--color-accent)!important;border-color:var(--color-accent)!important}[data-gt2-bell-full-color]:hover{background-color:rgba(var(--color-raw-accent),.1)!important}[data-testid=app-bar-back] svg,[data-testid=app-bar-close] svg,[data-testid=searchBoxOverflowButton] svg,a[href*=\"/messages/compose\"] svg,a[href*=\"/messages/settings\"] svg,a[href^=\"/messages/\"][href*=\"/info\"] svg,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/direct_messages\"] svg,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/explore\"] svg,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/notifications\"] svg,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/trends\"] svg,div[data-testid=primaryColumn]>div>div:first-child>div:first-child>div>div>div>div>div:nth-child(2) div[aria-haspopup] svg{color:var(--color-accent)!important}[data-testid=app-bar-back]:hover,[data-testid=app-bar-close]:hover,[data-testid=searchBoxOverflowButton]:hover,a[href*=\"/messages/compose\"]:hover,a[href*=\"/messages/settings\"]:hover,a[href^=\"/messages/\"][href*=\"/info\"]:hover,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/direct_messages\"]:hover,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/explore\"]:hover,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/notifications\"]:hover,body:not([data-page-pathname^=\"settings/\"]) a[href*=\"/settings/trends\"]:hover,div[data-testid=primaryColumn]>div>div:first-child>div:first-child>div>div>div>div>div:nth-child(2) div[aria-haspopup]:hover{background-color:rgba(var(--color-raw-accent),.1)!important}.gt2-opt-color-override :not(#placeholder)>.r-13gxpu9:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-1e0i1xg:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-1n1174f:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-1qkqhnw:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-1u5vp33:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-2o3veo:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-58mm23:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-61mi1v:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-6743kw:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-daml9f:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-dyo1pg:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-iogyil:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-mhzhfq:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-mjbqy8:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-nw8l94:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-pxzkq4:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-ucruu0:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-xfsgu1:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]),.gt2-opt-color-override :not(#placeholder)>.r-xyrcl7:not([data-gt2-color-override-ignore]):not([href=\"/i/keyboard_shortcuts\"]){color:var(--color-accent)!important}.gt2-opt-color-override .r-11mmphe:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-141ztgp:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-15zavzp:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-161anm9:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-16uoikt:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-19xls35:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1d28s8i:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1iofnty:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1kbil5v:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1mqg5jq:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1oux8jo:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1v3952k:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1xl5njo:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1y0ydr9:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1yd53u3:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-2a99tl:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-4rwt92:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-57jueo:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-5ctkeg:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-6yb0ro:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-9h97i0:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-as53oi:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-bym8x3:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-d5u5q4:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-dbkiaw:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-in38py:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-l7fug5:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-n7vpbo:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-o1b8s3:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-p1n3y5:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-s9itga:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-sl5e8k:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-ukm9ly:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-v6khid:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-vq7458:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-yness5:not([data-gt2-color-override-ignore]),.gt2-opt-color-override [role^=radio]>[style*=border-color]:not([style*=\"196, 207, 214\"]):not([style*=\"61, 84, 102\"]):not([style*=\"105, 121, 135\"]):not([data-gt2-color-override-ignore]){border-color:var(--color-accent)!important}.gt2-opt-color-override .r-18z3xeu:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1dbsxl1:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1dgebii:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1glhoi6:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1hmhqf0:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1qqlz1x:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1smv0ti:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1vkxrha:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1vm9sjz:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1y0hbxw:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-akbbt1:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-b5skir:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-b6cyrz:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-ehp08b:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-evx7rm:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-uc097p:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-urgr8i:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-xw9v2f:not([data-gt2-color-override-ignore]){background-color:var(--color-accent)!important}.gt2-opt-color-override .r-10uxyot:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1398f9q:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1bek5y6:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1ho5ue4:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1q8d70v:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1q8gm4o:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1up5ays:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1vxd3ld:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-4fqi4g:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-75i7r9:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-bnzbsy:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-dvf0r7:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-j9ra1a:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-ri3bjg:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-va2hk5:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-vrom3q:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-wcu338:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-zv2cs0:not([data-gt2-color-override-ignore]){background-color:rgba(var(--color-raw-accent),.1)!important}.gt2-opt-color-override .r-1g95jii:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1kplyi6:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1ljv63d:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1op4b40:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1q3imqu:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1q8eqjg:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1qhlxry:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1ucxkr8:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1urml5z:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1vitrf9:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-1wgs45s:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-88ljsu:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-l779s2:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-njt2r9:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-pg0o0i:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-xsbikc:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-z5urpw:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]),.gt2-opt-color-override .r-zx61xx:not([data-gt2-color-override-ignore]):not([data-testid=confirmationSheetConfirm]){background-color:rgba(var(--color-raw-accent),.7)!important}.gt2-opt-color-override .r-13g0htx:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1bih22f:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1cqwhho:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1cstf6x:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1pfvgl4:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1v12qsz:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-1wzm90r:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-4m1y5e:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-6q7mtj:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-b8m25f:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-cdj8wb:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-fne7zz:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-hy56xe:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-jd07pc:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-jlh3ao:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-n0hhbi:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-nlrx61:not([data-gt2-color-override-ignore]),.gt2-opt-color-override .r-yab67o:not([data-gt2-color-override-ignore]){box-shadow:var(--color-accent) 0 0 0 1px!important}.gt2-opt-color-override [data-testid=toolBar] [role=progressbar] svg circle:nth-child(2){stroke:var(--color-accent)!important}@font-face{font-family:Rosetta;src:url(https://abs.twimg.com/a/1496201771/font/rosetta-icons-Regular.woff)}@font-face{font-family:Edge;src:url(https://abs.twimg.com/a/1569889127/font/edge-icons-Regular.woff)}.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f147\";font-family:Rosetta;font-size:19px;-webkit-text-stroke-width:0;padding:7px 8.82px 7.75px}.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-favorite-likes [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child,.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f147\";font-family:Rosetta;font-size:25px;-webkit-text-stroke-width:0;padding:8.5px 8px 10px}.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-favorite-likes [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>svg,.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-favorite-likes [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-favorite-likes [data-testid$=like]:hover>div:first-child>div:first-child>div{background-color:rgba(var(--color-raw-yellow),.1)!important}.gt2-opt-favorite-likes [data-testid=like]:hover>div:first-child,.gt2-opt-favorite-likes [data-testid=unlike]>div:first-child{color:var(--color-yellow)!important}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f148\";font-family:Rosetta;font-size:19px;-webkit-text-stroke-width:0;padding:7px 9.18px 7.75px}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet] [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child,.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:first-child:before{content:\"\\f148\";font-family:Rosetta;font-size:24px;-webkit-text-stroke-width:0;padding:8.5px 8.9px 10px}.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [aria-modal]>div>div:first-child [data-testid$=like]>div:first-child>div:first-child>svg,.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons:not(.gt2-opt-favorite-likes) [data-testid=tweet]+div [data-testid$=like]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>div:first-child:before{content:\"\\f151\";font-family:Rosetta;font-size:16.5px;-webkit-text-stroke-width:0;padding:7px 9.16px 7.75px}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid=reply]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>div:first-child,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>div:first-child:before{content:\"\\f151\";font-family:Rosetta;font-size:20px;-webkit-text-stroke-width:0;padding:8.5px 9.3px 10px}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid=reply]>div:first-child>div:first-child>svg,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid=reply]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>div:first-child,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>div:first-child:before,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>div:first-child:before{content:\"\\f152\";font-family:Rosetta;font-size:20px;-webkit-text-stroke-width:0;padding:8.5px 6.8px 10px}.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [aria-modal]>div>div:first-child [data-testid$=retweet]>div:first-child>div:first-child>svg,.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet]+div [data-testid$=retweet]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>div:first-child:before{content:\"\\f152\";font-family:Rosetta;font-size:16.5px;-webkit-text-stroke-width:0;padding:7px 7.12px 7.75px}.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid=tweet] [data-testid$=retweet]>div:first-child>div:first-child>svg{display:none}.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>div:first-child{position:relative}.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>div:first-child:before{content:\"\\f196\";font-family:Rosetta;font-size:16.5px;-webkit-text-stroke-width:0;padding:7px 9.7px 7.75px}.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>div:not(:first-child),.gt2-opt-rosetta-icons [data-testid$=caret]>div:first-child>div:first-child>svg{display:none}.gt2-icon{fill:currentColor;color:var(--color-gray-light);height:1em;width:auto}.gt2-icon-hover-dummy{background-color:var(--color-accent);border-radius:9999px;height:39px;opacity:0;position:absolute;transition:opacity .2s ease-in-out;width:39px}.gt2-opt-bird-icon svg path[d^=\"M21.742 21.75l-7.563-11.179 7.056-8.321h-2.456l-5.691 6.714-4.54-6.714H2.359l7.29 10.776L2.25 21.75h2.456l6.035-7.118 4.818 7.118h6.191-.008zM7.739 3.818L18.81 20.182h-2.447L5.29 3.818h2.447z\"]{-webkit-mask-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578 9.3 9.3 0 0 1-2.958 1.13 4.66 4.66 0 0 0-7.938 4.25 13.23 13.23 0 0 1-9.602-4.868c-.4.69-.63 1.49-.63 2.342A4.66 4.66 0 0 0 3.96 9.824a4.65 4.65 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568 4.7 4.7 0 0 1-2.104.08 4.66 4.66 0 0 0 4.352 3.234 9.35 9.35 0 0 1-5.786 1.995 10 10 0 0 1-1.112-.065 13.18 13.18 0 0 0 7.14 2.093c8.57 0 13.255-7.098 13.255-13.254q0-.301-.014-.602a9.5 9.5 0 0 0 2.323-2.41z'/%3E%3C/svg%3E\");mask-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578 9.3 9.3 0 0 1-2.958 1.13 4.66 4.66 0 0 0-7.938 4.25 13.23 13.23 0 0 1-9.602-4.868c-.4.69-.63 1.49-.63 2.342A4.66 4.66 0 0 0 3.96 9.824a4.65 4.65 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568 4.7 4.7 0 0 1-2.104.08 4.66 4.66 0 0 0 4.352 3.234 9.35 9.35 0 0 1-5.786 1.995 10 10 0 0 1-1.112-.065 13.18 13.18 0 0 0 7.14 2.093c8.57 0 13.255-7.098 13.255-13.254q0-.301-.014-.602a9.5 9.5 0 0 0 2.323-2.41z'/%3E%3C/svg%3E\");-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:cover;mask-size:cover;stroke:currentColor;stroke-width:100;transform:scale(1.2) translate(-2px,-2px)}.gt2-opt-bird-icon svg path[d^=\"M21.742 21.75l-7.563-11.179 7.056-8.321h-2.456l-5.691 6.714-4.54-6.714H2.359l7.29 10.776L2.25 21.75h2.456l6.035-7.118 4.818 7.118h6.191-.008zM7.739 3.818L18.81 20.182h-2.447L5.29 3.818h2.447z\"]~*{display:none}.gt2-opt-bird-icon [data-gt2-icon=\"vendor/twitter-x\"]{-webkit-mask-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578 9.3 9.3 0 0 1-2.958 1.13 4.66 4.66 0 0 0-7.938 4.25 13.23 13.23 0 0 1-9.602-4.868c-.4.69-.63 1.49-.63 2.342A4.66 4.66 0 0 0 3.96 9.824a4.65 4.65 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568 4.7 4.7 0 0 1-2.104.08 4.66 4.66 0 0 0 4.352 3.234 9.35 9.35 0 0 1-5.786 1.995 10 10 0 0 1-1.112-.065 13.18 13.18 0 0 0 7.14 2.093c8.57 0 13.255-7.098 13.255-13.254q0-.301-.014-.602a9.5 9.5 0 0 0 2.323-2.41z'/%3E%3C/svg%3E\");mask-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578 9.3 9.3 0 0 1-2.958 1.13 4.66 4.66 0 0 0-7.938 4.25 13.23 13.23 0 0 1-9.602-4.868c-.4.69-.63 1.49-.63 2.342A4.66 4.66 0 0 0 3.96 9.824a4.65 4.65 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568 4.7 4.7 0 0 1-2.104.08 4.66 4.66 0 0 0 4.352 3.234 9.35 9.35 0 0 1-5.786 1.995 10 10 0 0 1-1.112-.065 13.18 13.18 0 0 0 7.14 2.093c8.57 0 13.255-7.098 13.255-13.254q0-.301-.014-.602a9.5 9.5 0 0 0 2.323-2.41z'/%3E%3C/svg%3E\");-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:cover;mask-size:cover}.gt2-opt-bird-icon svg path[d^=\"M21.742 21.75l-7.563-11.179 7.056-8.321h-2.456l-5.691 6.714-4.54-6.714H2.359l7.29 10.776L2.25 21.75h2.456l6.035-7.118 4.818 7.118h6.191-.008zM7.739 3.818L18.81 20.182h-2.447L5.29 3.818h2.447z\"]{color:var(--color-accent)}.gt2-opt-highlight-link-cards [data-gt2-link-card],.gt2-opt-highlight-link-cards [data-gt2-link-card] :not(.rounded-xs){border-radius:0!important}.gt2-opt-highlight-link-cards [data-gt2-link-card]:after{border:2px solid var(--color-accent);content:\"\";inset:0;pointer-events:none;position:absolute;z-index:1}.gt2-opt-highlight-link-cards [data-gt2-link-card-destination],.gt2-opt-highlight-link-cards [data-gt2-link-card-destination] *{color:var(--color-accent)!important;font-size:16px!important;font-weight:700!important;line-height:22px!important}body{--gt2-main-width:600px}body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *){--gt2-sidebars-space:0px;--gt2-main-width:clamp(600px,100vw - var(--scrollbar-width,17px) - var(--gt2-sidebars-space) - 20px,var(--gt2-wider-main-width,800px))}@media (min-width:1005px){body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *){--gt2-sidebars-space:360px}body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *).gt2-opt-small-sidebars{--gt2-sidebars-space:300px}}@media (min-width:1005px) and (max-width:1095px){body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *){--gt2-sidebars-space:300px}}@media (min-width:1230px){body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *).gt2-opt-small-sidebars:not(.gt2-opt-left-sidebar-only){--gt2-sidebars-space:600px}}@media (min-width:1350px){body.gt2-opt-wider-main:not([data-page-type=messages]):not([data-gt2-page=messages] *):not(.gt2-opt-small-sidebars):not(.gt2-opt-left-sidebar-only){--gt2-sidebars-space:720px}}.gt2-opt-hide-ads .gt2-right-sidebar~aside[role=complementary]:not(:has([data-testid=UserCell])),.gt2-opt-hide-ads :is(.gt2-sidebar-element-trends,[data-testid=sidebarColumn]) section>div>div>div:has([data-gt2-ad]),.gt2-opt-hide-ads :is(.gt2-sidebar-element-trends,[data-testid=sidebarColumn]) section>div>div>div:has([data-testid=trend] path[d^=\"M19.498 3h-15c-1.381\"]),.gt2-opt-hide-ads [data-testid=cellInnerDiv]:has(:is([data-testid=eventHero],[data-testid=trend],[data-testid=UserCell]) path[d^=\"M19.498 3h-15c-1.381\"])>*,.gt2-opt-hide-ads [data-testid=cellInnerDiv]:has([data-gt2-ad])>*,.gt2-opt-hide-ads [data-testid=cellInnerDiv]:has([data-testid=placementTracking]>article[data-testid=tweet])>*,.gt2-opt-hide-ads [data-testid=sidebarColumn] [data-testid=UserCell]:has(path[d^=\"M19.498 3h-15c-1.381\"]){display:none!important}html[data-gt2-closing-paywall] #layers{display:none!important}body[data-page-type=profile].gt2-opt-legacy-profile main{margin-top:calc((100vw - var(--scrollbar-width))/3 + 117px)!important;min-height:880px}body[data-page-type=profile].gt2-opt-legacy-profile main>div{transition:margin-top .25s ease-in-out}body[data-page-type=profile].gt2-opt-legacy-profile main div[data-testid=primaryColumn]>div{border-top:1px solid var(--color-gray-dark)!important}body[data-page-type=profile].gt2-opt-legacy-profile main div[data-testid=primaryColumn]>div>:first-child,body[data-page-type=profile].gt2-opt-legacy-profile main div[data-testid=primaryColumn]>div>:last-child>div>div>:first-child{left:-9999999px;position:absolute;top:0}body[data-page-type=profile].gt2-opt-legacy-profile main div[data-testid=primaryColumn]>div>:last-child>div>div>:nth-child(2){border-top-width:0}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-profile-not-found main>div{margin-top:unset!important}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-profile-not-found .gt2-legacy-profile-info a,body[data-page-type=profile].gt2-opt-legacy-profile.gt2-profile-not-found .gt2-legacy-profile-nav a{pointer-events:none}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-profile-not-found.gt2-scrolled-down-banner .gt2-legacy-profile-info{display:none}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-banner,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav{z-index:1}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-banner{align-items:center;background-color:var(--color-gray-dark);display:flex;height:calc((100vw - var(--scrollbar-width))/3);margin-top:47px;overflow:hidden;width:100%}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-banner img{width:inherit}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-banner img[src=\"\"]{display:none}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav{background-color:var(--color-navbar);border-bottom:1px solid rgba(0,0,0,.25);display:flex;height:60px;width:100%}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav a,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav a:link,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav a:visited{color:var(--color-accent);text-decoration-line:none}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav a:hover,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav a:link:hover,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav a:visited:hover{text-decoration-line:underline}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav>div{display:flex;height:inherit;position:absolute}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left{align-items:center;width:0}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-nav-avatar img{border-radius:9999px;transition:filter .25s}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-nav-avatar img:hover{cursor:pointer;filter:brightness(.85)}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left>div{display:flex;flex-direction:column;margin-left:10px}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left>div .gt2-legacy-profile-name span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center a{padding:10px 15px;text-align:center;text-decoration-line:none!important}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center a div{color:var(--color-gray-light)!important;font-weight:700}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center a div:first-child{font-size:calc(12px + var(--font-increment))}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center a div:nth-child(2){font-size:calc(18px + var(--font-increment))}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center a:hover{border-bottom:3px solid var(--color-accent)}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-center a:hover div:nth-child(2){color:var(--color-accent)!important}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right{align-items:center;right:0}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right [href=\"/settings/profile\"],body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right [role=button],body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-nav .gt2-legacy-profile-nav-right div[data-testid=placementTracking]>div{margin-bottom:0}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-name{color:var(--color-text)!important;font-size:calc(18px + var(--font-increment));font-weight:800}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-screen-name-wrap{display:flex}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-screen-name{color:var(--color-gray-light);font-size:calc(14px + var(--font-increment))}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-screen-name:not(:empty):before{content:\"@\"}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info{background-color:unset;border:unset;display:flex;flex-direction:column;padding-bottom:10px}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info a,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info a:link,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info a:visited{color:var(--color-accent);text-decoration-line:none}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info a:hover,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info a:link:hover,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info a:visited:hover{text-decoration-line:underline}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info>:empty{display:none}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-screen-name{color:var(--color-gray-light)!important}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-description:not(:empty),body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-description:not(:empty) [data-testid=UserDescription]{color:var(--color-text)}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-description:not(:empty) [data-testid=UserDescription]+div{width:-moz-max-content;width:max-content}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-description:not(:empty) [data-testid=UserDescription]+div:hover{text-decoration-line:underline}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-automated,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-description:not(:empty),body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-screen-name-wrap{margin-bottom:12px!important}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-automated{margin:unset}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-items span,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-items svg{color:var(--color-gray-light)}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-items a:hover{text-decoration-color:var(--color-gray-light)}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-items [data-testid=UserProfileHeader_Items]>:not(:last-child){display:block;margin-bottom:4px}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-items>:not(:last-child),body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-name{width:-moz-fit-content;width:fit-content}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-followers-you-follow:not(:empty){margin-top:12px;padding-right:10px}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-followers-you-follow:not(:empty) div,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-followers-you-follow:not(:empty) span{color:var(--color-gray-light)}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-followers-you-follow:not(:empty):hover a{text-decoration-color:var(--color-gray-light)}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-birthday,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-joined-at,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-location,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-url{display:inline-flex}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-birthday svg,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-joined-at svg,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-location svg,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-url svg{height:1.25em;margin-right:5px}body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-followers-you-follow .gt2-blocked-profile-followers-you-follow span,body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-birthday:not(.gt2-blocked-profile-url),body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-joined-at:not(.gt2-blocked-profile-url),body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-location:not(.gt2-blocked-profile-url),body[data-page-type=profile].gt2-opt-legacy-profile .gt2-legacy-profile-info .gt2-legacy-profile-item .gt2-blocked-profile-url:not(.gt2-blocked-profile-url){color:var(--color-gray-light)}body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-banner,body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-nav{position:absolute}body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-nav{margin-top:calc((100vw - var(--scrollbar-width))/3 + 47px)}body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-nav-avatar{filter:drop-shadow(2.5px 0 0 var(--color-navbar)) drop-shadow(-2.5px 0 0 var(--color-navbar)) drop-shadow(0 2.5px 0 var(--color-navbar)) drop-shadow(0 -2.5px 0 var(--color-navbar)) drop-shadow(2.5px 2.5px 0 var(--color-navbar)) drop-shadow(-2.5px -2.5px 0 var(--color-navbar)) drop-shadow(-2.5px 2.5px 0 var(--color-navbar)) drop-shadow(2.5px -2.5px 0 var(--color-navbar));margin-bottom:100px}body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-nav-avatar img{height:200px;width:200px}body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-name,body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-nav-avatar img[src=\"\"],body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-screen-name-wrap{display:none}body[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-legacy-profile-info{padding-top:30px}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner main>div{margin-top:50px}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-banner,body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-nav{position:fixed}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-banner{height:15px!important}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-banner img{transform:unset!important}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-nav{margin-top:62px}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-nav-avatar img{height:36px;width:36px}body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-info .gt2-legacy-profile-name,body[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-legacy-profile-info .gt2-legacy-profile-screen-name-wrap{display:none}body[data-page-type=profile].gt2-opt-legacy-profile:not([data-page-pathname*=\"/following\"]):not([data-page-pathname*=\"/followers\"]):not([data-page-pathname*=\"/likes\"]) .gt2-legacy-profile-stats-tweets,body[data-page-type=profile].gt2-opt-legacy-profile[data-page-pathname*=\"/followers\"] .gt2-legacy-profile-stats-followers,body[data-page-type=profile].gt2-opt-legacy-profile[data-page-pathname*=\"/following\"] .gt2-legacy-profile-stats-following,body[data-page-type=profile].gt2-opt-legacy-profile[data-page-pathname*=\"/likes\"] .gt2-legacy-profile-stats-likes{border-bottom:3px solid var(--color-accent)}body[data-page-type=profile].gt2-opt-legacy-profile:not([data-page-pathname*=\"/following\"]):not([data-page-pathname*=\"/followers\"]):not([data-page-pathname*=\"/likes\"]) .gt2-legacy-profile-stats-tweets div:nth-child(2),body[data-page-type=profile].gt2-opt-legacy-profile[data-page-pathname*=\"/followers\"] .gt2-legacy-profile-stats-followers div:nth-child(2),body[data-page-type=profile].gt2-opt-legacy-profile[data-page-pathname*=\"/following\"] .gt2-legacy-profile-stats-following div:nth-child(2),body[data-page-type=profile].gt2-opt-legacy-profile[data-page-pathname*=\"/likes\"] .gt2-legacy-profile-stats-likes div:nth-child(2){color:var(--color-accent)!important}body:not(.gt2-opt-legacy-profile) main,body:not([data-page-type=profile]) main{margin-top:56px}body:not(.gt2-opt-legacy-profile) .gt2-legacy-profile-banner,body:not(.gt2-opt-legacy-profile) .gt2-legacy-profile-info,body:not(.gt2-opt-legacy-profile) .gt2-legacy-profile-nav,body:not([data-page-type=profile]) .gt2-legacy-profile-banner,body:not([data-page-type=profile]) .gt2-legacy-profile-info,body:not([data-page-type=profile]) .gt2-legacy-profile-nav{display:none}.gt2-nav{background-color:var(--color-navbar);border-bottom:1px solid rgba(0,0,0,.25);display:flex;height:46px;position:fixed;width:100%;z-index:1}.gt2-nav .gt2-nav-left>a{display:inline-flex;height:100%;padding:0;transition:all .15s ease-in-out;width:-moz-fit-content;width:fit-content}.gt2-nav .gt2-nav-left>a svg{color:var(--color-gray-light);width:calc(23px + var(--font-increment))}.gt2-nav .gt2-nav-left>a>div{background-color:unset!important;margin-top:calc(var(--font-increment)*-1.25);padding:10px 15px}.gt2-nav .gt2-nav-left>a>div>div:first-child>div{background-color:var(--color-accent);border-color:var(--color-elem);color:var(--color-text-2);font-size:calc(11px + var(--font-increment)*.75)}.gt2-nav .gt2-nav-left>a>div>div:not(:first-child):not(.gt2-nav-header){display:none}.gt2-nav .gt2-nav-left>a>div .gt2-nav-header{color:var(--color-gray);font-size:calc(13px + var(--font-increment));font-weight:700;margin-left:calc(3px + var(--font-increment));margin-right:3px}.gt2-nav .gt2-nav-left>a.active,.gt2-nav .gt2-nav-left>a:hover{border-bottom:.2em solid var(--color-accent)}.gt2-nav .gt2-nav-left>a.active .gt2-nav-header,.gt2-nav .gt2-nav-left>a.active svg,.gt2-nav .gt2-nav-left>a.active>div>div:nth-child(2),.gt2-nav .gt2-nav-left>a:hover .gt2-nav-header,.gt2-nav .gt2-nav-left>a:hover svg,.gt2-nav .gt2-nav-left>a:hover>div>div:nth-child(2){color:var(--color-accent)}.gt2-nav .gt2-nav-center{position:absolute;right:calc(50% - 12px);top:50%;transform:translateY(-50%);width:calc(24px + var(--font-increment))}.gt2-nav .gt2-nav-center .gt2-nav-bird{display:flex}.gt2-nav .gt2-nav-center svg{height:calc(24px + var(--font-increment));width:calc(24px + var(--font-increment))}.gt2-nav .gt2-nav-center svg path{color:#1da1f2;fill:currentColor}.gt2-nav .gt2-nav-right{align-items:center;display:flex;height:100%;position:absolute;right:0}.gt2-nav .gt2-nav-right .gt2-search>div{background:unset;border:1px solid var(--color-gray-dark);border-radius:21px;height:auto;margin-bottom:0;padding-top:0!important;position:relative;right:10px;transition:all .2s ease-in-out;width:300px}.gt2-nav .gt2-nav-right .gt2-search>div input{color:var(--color-text);font-size:14px;height:32px;min-height:0!important;padding:8px}.gt2-nav .gt2-nav-right .gt2-search>div:focus-within{border:1px solid var(--color-accent)}.gt2-nav .gt2-nav-right .gt2-search>div form>div:first-child>div{background-color:var(--color-elem);border:0;min-height:0!important}.gt2-nav .gt2-nav-right .gt2-search>div form>div:first-child>div>div{border-width:0!important}.gt2-nav .gt2-nav-right .gt2-search>div form>div:nth-child(2)>div{top:15px!important}.gt2-nav .gt2-nav-right .gt2-toggle-navbar-dropdown{height:34px;margin-left:5px;margin-right:15px;width:34px}.gt2-nav .gt2-nav-right .gt2-toggle-navbar-dropdown img{backface-visibility:hidden;border-radius:9999px;height:100%;transition:filter .2s ease-in-out;width:100%}.gt2-nav .gt2-nav-right .gt2-toggle-navbar-dropdown img:hover{filter:brightness(87.5%)}.gt2-nav .gt2-nav-right .gt2-toggle-navbar-dropdown:hover{cursor:pointer}.gt2-nav .gt2-nav-right .gt2-compose{align-items:center;background-color:var(--color-accent);border-radius:9999px;color:var(--color-text-2);display:inline-flex;font-size:var(--font-size);font-weight:700;min-height:34px;padding:0 16px}.gt2-nav .gt2-nav-right .gt2-compose:hover{cursor:pointer}.gt2-navbar-dropdown{max-height:calc(100vh - 64px)!important;-ms-overflow-style:none;scrollbar-width:none;top:54px!important}.gt2-navbar-dropdown>::-webkit-scrollbar{display:none}.gt2-navbar-dropdown [data-testid=Dropdown]{display:flex;opacity:0}.gt2-navbar-dropdown [data-testid=Dropdown].gt2-navbar-dropdown-buttons-added{opacity:1}.gt2-navbar-dropdown [data-testid=Dropdown] a:hover{background-color:var(--color-elem-sel)}.gt2-navbar-dropdown [data-testid=Dropdown]>div{min-width:unset}.gt2-navbar-dropdown [data-testid=Dropdown]>div>div>a>div{padding:calc(14px + var(--font-increment))}.gt2-navbar-dropdown [data-testid=Dropdown]>div [aria-expanded]{display:none}.gt2-navbar-dropdown [data-testid=Dropdown]>div section a{padding:calc(14px + var(--font-increment))}.gt2-navbar-dropdown [data-testid=Dropdown]>a{padding:0}.gt2-navbar-dropdown [data-testid=Dropdown]>a>div{padding:calc(14px + var(--font-increment))}.gt2-navbar-dropdown [data-testid=Dropdown]>a>div>div:nth-child(2){display:none}.gt2-navbar-dropdown [data-testid=Dropdown]>a.gt2-toggle-logout{color:var(--color-text);padding:calc(14px + var(--font-increment));text-decoration-line:none}.gt2-navbar-dropdown [data-testid=Dropdown]>a.gt2-toggle-logout:link,.gt2-navbar-dropdown [data-testid=Dropdown]>a.gt2-toggle-logout:visited{color:var(--color-text)}.gt2-navbar-dropdown [data-testid=Dropdown]>a span{color:var(--color-text);font-size:calc(15px + var(--font-increment));font-weight:400;margin-left:0}.gt2-navbar-dropdown svg{height:1.25em;margin-right:10px;width:1.25em}.gt2-search-added div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div>div>div:first-child{display:none}.gt2-opt-sticky-sidebars:not(.gt2-opt-legacy-profile) div[data-testid=sidebarColumn]>div>div:nth-child(2),.gt2-opt-sticky-sidebars:not([data-page-type=profile]) div[data-testid=sidebarColumn]>div>div:nth-child(2){height:calc(100vh - 47px);position:fixed;top:56px!important}.gt2-opt-sticky-sidebars[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) .gt2-left-sidebar-container,.gt2-opt-sticky-sidebars[data-page-type=profile].gt2-opt-legacy-profile:not(.gt2-scrolled-down-banner) div[data-testid=sidebarColumn]>div>div:nth-child(2){position:absolute;top:0!important}.gt2-opt-sticky-sidebars[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-left-sidebar-container,.gt2-opt-sticky-sidebars[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner div[data-testid=sidebarColumn]>div>div:nth-child(2){position:fixed;top:132px!important}.gt2-opt-sticky-sidebars[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner div[data-testid=sidebarColumn]>div>div:nth-child(2){height:calc(100vh - 122px)}.gt2-opt-sticky-sidebars[data-page-type=profile].gt2-opt-legacy-profile.gt2-scrolled-down-banner .gt2-left-sidebar-container{height:calc(100vh - 132px)}.gt2-opt-sticky-sidebars div[data-testid=sidebarColumn]>div>div:first-child{margin-top:0!important}.gt2-opt-sticky-sidebars div[data-testid=sidebarColumn]>div>div:nth-child(2){bottom:unset!important;margin-top:-10px;-ms-overflow-style:none;overflow-x:hidden;overflow-y:scroll;padding-top:10px;scrollbar-width:none}.gt2-opt-sticky-sidebars div[data-testid=sidebarColumn]>div>div:nth-child(2)::-webkit-scrollbar{display:none}.gt2-opt-sticky-sidebars.gt2-not-logged-in div[data-testid=sidebarColumn]>div>div:nth-child(2){height:calc(100vh - 64px);top:64px!important}body:not(.gt2-opt-sticky-sidebars){min-height:unset!important}body:not(.gt2-opt-sticky-sidebars) div[data-testid=sidebarColumn]>div>div:first-child{margin-top:0!important}body:not(.gt2-opt-sticky-sidebars) div[data-testid=sidebarColumn]>div>div:nth-child(2){bottom:unset!important;position:absolute;top:0!important}.gt2-opt-wider-main main .r-1ye8kvj{max-width:var(--gt2-main-width)!important}.gt2-opt-small-sidebars .gt2-dashboard-profile{width:290px!important}.gt2-opt-small-sidebars .gt2-dashboard-profile .gt2-banner{height:96px!important}.gt2-opt-small-sidebars .gt2-dashboard-profile .gt2-avatar{height:72px!important;width:72px!important}.gt2-opt-small-sidebars .gt2-dashboard-profile .gt2-toggle-acc-switcher-dropdown,.gt2-opt-small-sidebars .gt2-dashboard-profile .gt2-toggle-lo-nightmode{bottom:calc(83px + (var(--font-increment) + 2px)/2)!important}.gt2-opt-small-sidebars .gt2-dashboard-profile .gt2-user{left:90px!important;top:103px!important}.gt2-opt-small-sidebars .gt2-dashboard-profile .gt2-user .gt2-name{width:160px!important}.gt2-opt-small-sidebars .gt2-left-sidebar,.gt2-opt-small-sidebars div[data-testid=sidebarColumn],.gt2-opt-small-sidebars div[data-testid=sidebarColumn]>div>div:nth-child(2),.gt2-opt-small-sidebars div[data-testid=sidebarColumn]>div>div:nth-child(2)>div>div{width:290px}.gt2-opt-small-sidebars .gt2-toggle-acc-switcher-dropdown{bottom:82px!important}.gt2-opt-small-sidebars .gt2-legacy-profile-nav-left>div:not(.gt2-legacy-profile-nav-avatar){width:254px}.gt2-opt-small-sidebars .gt2-legacy-profile-nav-center{padding-left:300px}body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav-left>div:not(.gt2-legacy-profile-nav-avatar){width:304px}body:not(.gt2-opt-small-sidebars) .gt2-legacy-profile-nav-center{padding-left:360px}.gt2-opt-square-avatars [data-testid*=UserAvatar-Container]>div>div>div>div,.gt2-opt-square-avatars [data-testid*=UserAvatar-Container]>div>div>div>div>*>div:not(:first-child){border-radius:var(--square-avatars-border-radius)!important;border-width:0}.gt2-opt-square-avatars [data-testid*=UserAvatar-Container]>div>div>div>div>*>div:first-child{border-radius:calc(var(--square-avatars-border-radius)*1.15)!important}.gt2-opt-square-avatars[data-page-type=profile][data-page-pathname$=\"/photo\"] #layers [data-testid=swipe-to-dismiss]>div>div>div{border-radius:var(--square-avatars-border-radius)!important}.gt2-opt-square-avatars .gt2-dashboard-profile .gt2-avatar{border-radius:calc(var(--square-avatars-border-radius)*1.15)}.gt2-opt-square-avatars .gt2-dashboard-profile .gt2-avatar img,.gt2-opt-square-avatars.gt2-opt-legacy-profile[data-page-type=profile] .gt2-legacy-profile-nav .gt2-legacy-profile-nav-left .gt2-legacy-profile-nav-avatar img{border-radius:var(--square-avatars-border-radius)}html{--font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Ubuntu,Helvetica Neue,sans-serif,TwitterChirp}html[data-gt2-font=browser]{--font-family:sans-serif,TwitterChirp}html[data-gt2-font=custom]{--font-family:var(--font-family-custom,system-ui),system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Ubuntu,Helvetica Neue,sans-serif,TwitterChirp}html[data-gt2-font=original]{--font-family:TwitterChirp,-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif}html[data-gt2-font=original]:lang(ja){--font-family:\"Segoe UI\",Meiryo,system-ui,-apple-system,BlinkMacSystemFont,sans-serif}body,html:not([data-gt2-font=original]) body .r-1qd0xha,html:not([data-gt2-font=original]) body .r-1tl8opc,html:not([data-gt2-font=original]) body .r-37j5jr{font-family:var(--font-family)!important}body.gt2-opt-font-stroke{-webkit-text-stroke-width:var(--font-stroke)}.gt2-opt-bigger-previews [data-testid=tweet] div[style*=max-width]:has(a[href*=\"/photo/\"] [data-testid=tweetPhoto]){align-self:stretch!important;max-width:none!important}.gt2-opt-bigger-previews [data-testid=tweet] a[href^=\"/\"][href*=\"/photo/\"] [data-testid=tweetPhoto]>img{display:block}.gt2-opt-bigger-previews [data-testid=tweet] div:not([role=link])>div>div>div>div{align-self:unset!important}.gt2-opt-bigger-previews [data-testid=tweet] div:not([role=link])>div>div>div>div a[href^=\"/\"][href*=\"/photo/\"]>div{height:unset!important;width:unset!important}.gt2-opt-bigger-previews [data-testid=tweet] div:not([role=link])>div>div>div>div a[href^=\"/\"][href*=\"/photo/\"]>div>div:first-child{padding-bottom:0!important}.gt2-opt-bigger-previews [data-testid=tweet] div:not([role=link])>div>div>div>div a[href^=\"/\"][href*=\"/photo/\"]>div>div:nth-child(2){position:relative}.gt2-opt-bigger-previews [data-testid=tweet] div:not([role=link])>div>div>div>div a[href^=\"/\"][href*=\"/photo/\"]>div>div:nth-child(2)>div{display:contents;position:relative}.gt2-opt-bigger-previews [data-testid=tweet] div:not([role=link])>div>div>div>div a[href^=\"/\"][href*=\"/photo/\"]>div>div:nth-child(2)>div>div{display:none}.gt2-opt-bigger-previews [data-testid=tweet] div:not([role=link])>div>div>div>div a[href^=\"/\"][href*=\"/photo/\"]>div>div:nth-child(2)>div>img{opacity:1;position:relative}.gt2-opt-show-media-with-content-warnings :not([data-testid=placementTracking])>*>[data-testid=tweet][data-gt2-show-media] *>[aria-labelledby]>div:not([data-testid])>div:not([data-testid]):not([role])>div:not([role])>div:not([role])>div:not([role]):first-child,.gt2-opt-show-media-with-content-warnings.gt2-opt-show-media-with-content-warnings-sel-7 :not([data-testid=placementTracking])>*>[data-testid=tweet] *>[aria-labelledby]>div:not([data-testid])>div:not([data-testid]):not([role])>div:not([role])>div:not([role])>div:not([role]):first-child{filter:unset}.gt2-opt-show-media-with-content-warnings :not([data-testid=placementTracking])>*>[data-testid=tweet][data-gt2-show-media] *>[aria-labelledby]>div:not([data-testid])>div:not([data-testid]):not([role])>div:not([role])>div:not([role])>div:not([role]):nth-child(2),.gt2-opt-show-media-with-content-warnings.gt2-opt-show-media-with-content-warnings-sel-7 :not([data-testid=placementTracking])>*>[data-testid=tweet] *>[aria-labelledby]>div:not([data-testid])>div:not([data-testid]):not([role])>div:not([role])>div:not([role])>div:not([role]):nth-child(2){display:none}[data-gt2-show-covered-media]>:first-child{filter:none!important}[data-gt2-show-covered-media]>:nth-child(2){display:none!important}[data-testid=cellInnerDiv].gt2-hidden+div>div>div:empty{height:0;margin:0}.gt2-opt-hide-translate-tweet-button .gt2-translate-tweet,.gt2-opt-hide-translate-tweet-button .gt2-translated-tweet,.gt2-opt-hide-translate-tweet-button .gt2-translated-tweet-info,.gt2-opt-hide-translate-tweet-button [data-testid=tweet] div[lang]+div[role=button]{display:none}.gt2-opt-hide-translate-tweet-button [data-testid=tweet] div[dir=ltr]:has(>svg[viewBox=\"0 0 33 32\"]+button:last-child){display:none}.gt2-opt-hide-grok-chat-buttons [data-testid=GrokDrawer],.gt2-opt-hide-grok-chat-buttons [data-testid=chat-drawer-root]{display:none!important}.gt2-opt-hide-tweet-grok-icon [data-testid=tweet] [role=group]>div:has(button svg[viewBox=\"0 0 33 32\"]),.gt2-opt-hide-tweet-grok-icon [data-testid=tweet] button:has(svg[viewBox=\"0 0 33 32\"]){display:none!important}.gt2-opt-tweet-icons-pull-left [data-testid=primaryColumn] [data-testid=tweet] div[role=group]:has([data-testid=reply]){justify-content:flex-start!important}.gt2-opt-tweet-icons-pull-left [data-testid=primaryColumn] [data-testid=tweet] div[role=group]:has([data-testid=reply])>*{flex:0 0 auto!important;margin-right:20px}.gt2-opt-tweet-icons-pull-left [data-testid=primaryColumn] [data-testid=tweet] div[role=group]:has([data-testid=reply])>:last-child{margin-right:0}.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=offer]{background-color:rgba(var(--color-raw-red),.1)!important;border-color:var(--color-red)!important}.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=offer]>div>span>span{color:var(--color-red)}.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=offer]>div>span>span:not(.gt2-qb-block){display:none}.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=blocked]{background-color:var(--color-red)!important;border-color:var(--color-red)!important}.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=blocked]>div>span>span{color:#fff}.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=blocked]:hover{background-color:var(--color-red-dark)!important;border-color:var(--color-red-dark)!important}.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=blocked]:hover>div>span>span:not(.gt2-qb-unblock),.gt2-opt-enable-quick-block [data-testid$=-follow][data-gt2-qb-state=blocked]:not(:hover)>div>span>span:not(.gt2-qb-blocked),.gt2-opt-enable-quick-block [data-testid$=-unfollow] [class^=gt2-qb]{display:none}.gt2-opt-enable-quick-block [data-testid=confirmationSheetConfirm]{background-color:var(--color-accent)!important}.gt2-opt-enable-quick-block [data-testid=confirmationSheetConfirm]>*{color:var(--color-text-2)!important}.gt2-opt-enable-quick-block [data-testid=confirmationSheetConfirm]:hover{filter:brightness(.9)}.gt2-hidden{display:none!important}.gt2-emoji{height:1.2em;margin:0 .075em -4px;width:1.2em}.gt2-translate-tweet{color:var(--color-accent);font-size:calc(13px + var(--font-increment));margin-top:5px;width:-moz-max-content;width:max-content}.gt2-translate-tweet:hover{cursor:pointer;text-decoration-line:underline}.gt2-translated-tweet-info{align-items:center;color:var(--color-gray);display:flex;font-size:calc(13px + var(--font-increment));gap:4px;min-height:20px}.gt2-translated-tweet-info svg{fill:currentColor;flex-shrink:0;height:16px}.gt2-translated-tweet-info .gt2-show-original{background:none;border:0;color:var(--color-accent);cursor:pointer;font:inherit;padding:0}.gt2-translated-tweet-info .gt2-show-original:hover{text-decoration-line:underline}body:not(.gt2-opt-hide-translate-tweet-button) [lang]:has(~.gt2-translated-tweet:not(.gt2-hidden,.gt2-translation-error)){display:none!important}[data-testid=tweet] div[dir=ltr]:has(>svg[viewBox=\"0 0 33 32\"]+button){margin:5px 0 0;order:1}[data-testid=tweet] div[dir=ltr]:has(>svg[viewBox=\"0 0 33 32\"]+button)+*~*{order:2}[data-testid=tweet] div[dir=ltr]:has(>svg[viewBox=\"0 0 33 32\"]+button)>svg:first-child{display:none}[data-testid=tweet] div[dir=ltr]:has(>svg[viewBox=\"0 0 33 32\"]+button)>svg+button{margin-left:0;padding-left:0}[data-testid=tweet] div[dir=ltr]:has(>svg[viewBox=\"0 0 33 32\"]+button)>svg+button div>span>span{font-size:0}[data-testid=tweet] div[dir=ltr]:has(>svg[viewBox=\"0 0 33 32\"]+button)>svg+button div>span>span:after{color:var(--color-accent);content:var(--gt2-translate-tweet-label);font-size:calc(13px + var(--font-increment))}.gt2-translated-tweet{color:var(--color-text);font-size:calc(15px + var(--font-increment));white-space:pre-line}.gt2-translated-tweet a,.gt2-translated-tweet a:link,.gt2-translated-tweet a:visited{color:var(--color-accent);text-decoration-line:none}.gt2-translated-tweet a:hover,.gt2-translated-tweet a:link:hover,.gt2-translated-tweet a:visited:hover{text-decoration-line:underline}.gt2-opt-hide-relevant-people:is(.gt2-opt-hide-relevant-people-sel-1,.gt2-opt-hide-relevant-people-sel-3) [data-testid=cellInnerDiv][data-gt2-relevant-people]>*{display:none!important}.gt2-opt-hide-relevant-people:is(.gt2-opt-hide-relevant-people-sel-2,.gt2-opt-hide-relevant-people-sel-3) .gt2-right-sidebar~div:has([data-testid=UserCell]):not(:has(a[href^=\"/i/connect_people\"])){display:none!important}.gt2-left-sidebar-container{margin-top:-10px;-ms-overflow-style:none;overflow-x:hidden;overflow-y:scroll;padding-top:10px;scrollbar-width:none;width:350px}.gt2-left-sidebar-container::-webkit-scrollbar{display:none}.gt2-left-sidebar-container:empty{display:none}.gt2-left-sidebar,.gt2-right-sidebar{display:flex;flex-direction:column}.gt2-left-sidebar>*,.gt2-right-sidebar>*{margin-bottom:11px;position:relative}.gt2-left-sidebar .gt2-sidebar-element-trends,.gt2-right-sidebar .gt2-sidebar-element-trends{background-color:var(--color-elem);border:1px solid var(--color-gray-dark);border-radius:0}.gt2-left-sidebar .gt2-legacy-profile-info,.gt2-right-sidebar .gt2-legacy-profile-info{order:1}.gt2-left-sidebar .gt2-sidebar-notice,.gt2-right-sidebar .gt2-sidebar-notice{order:3}.gt2-left-sidebar .gt2-dashboard-profile,.gt2-right-sidebar .gt2-dashboard-profile{order:4}.gt2-left-sidebar .gt2-sidebar-element-trends,.gt2-right-sidebar .gt2-sidebar-element-trends{margin-left:0;margin-right:0;margin-top:0;order:5}html[data-gt2-trends-title] .gt2-sidebar-element-trends h2{font-size:0!important}html[data-gt2-trends-title] .gt2-sidebar-element-trends h2>*{display:none!important}html[data-gt2-trends-title] .gt2-sidebar-element-trends h2:before{content:var(--gt2-trends-title);font-size:calc(20px + var(--font-increment))}.gt2-right-sidebar~div{border-color:var(--color-gray-dark)}.gt2-right-sidebar~div:not(:has(*)){display:none}.gt2-right-sidebar~div:has([data-testid=news_sidebar]){order:1}.gt2-right-sidebar~div.gt2-sidebar-element-trends{order:2}.gt2-right-sidebar~div:has([data-testid=UserCell]){order:3}.gt2-right-sidebar~div:has(nav){order:4}.gt2-right-sidebar~div:has(a[href^=\"/i/premium_sign_up\"]){display:none}.gt2-right-sidebar~div>div{border-width:0!important}.gt2-right-sidebar~div>div:last-child{margin-bottom:0!important}body[data-page-pathname=search] .gt2-right-sidebar+div>div{border-bottom-width:1px!important}body.gt2-opt-left-sidebar-only.gt2-opt-left-trends:not([data-page-type=search]) .gt2-right-sidebar{order:-2}body.gt2-opt-left-sidebar-only.gt2-opt-left-trends:not([data-page-type=search]) .gt2-right-sidebar~.gt2-sidebar-element-trends{order:-1}.gt2-right-sidebar+div{padding-top:0}.gt2-right-sidebar+div [data-testid=super-upsell-UpsellCardRenderProperties]>div{border-width:0}nav:has(>div>a[href*=\"/tos\"])>*{height:14px}nav:has(>div>a[href*=\"/tos\"])>button>div,nav:has(>div>a[href*=\"/tos\"])>div:last-child{line-height:14px}.gt2-dashboard-profile{background-color:var(--color-elem);border:1px solid var(--color-gray-dark);box-sizing:border-box;display:flex;flex-direction:column;margin-bottom:10px;right:0;z-index:1}.gt2-dashboard-profile a:not([href]){cursor:default}.gt2-dashboard-profile .gt2-banner{background-color:var(--color-gray);background-position:0 50%;background-size:100%;height:116px;width:100%}.gt2-dashboard-profile>div .gt2-avatar{align-items:center;background-color:var(--color-elem);border-radius:9999px;display:flex;height:82px;justify-content:center;margin:-30px 0 0 8px;width:82px}.gt2-dashboard-profile>div .gt2-avatar img{backface-visibility:hidden;border-radius:inherit;height:90%;transition:filter .2s ease-in-out;width:90%}.gt2-dashboard-profile>div .gt2-avatar img:hover{filter:brightness(87.5%)}.gt2-dashboard-profile>div .gt2-user{color:var(--color-text);display:flex;flex-direction:column;height:-moz-fit-content;height:fit-content;left:100px;position:absolute;top:calc(125px - var(--font-increment)*2);width:185px}.gt2-dashboard-profile>div .gt2-user .gt2-name{font-size:calc(18px + var(--font-increment));font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:210px}.gt2-dashboard-profile>div .gt2-user .gt2-name:hover{text-decoration:underline}.gt2-dashboard-profile>div .gt2-user .gt2-screenname{color:var(--color-gray-light);font-size:calc(14px + var(--font-increment))}.gt2-dashboard-profile>div .gt2-user .gt2-screenname:hover span{text-decoration:underline}.gt2-dashboard-profile>div .gt2-toggle-acc-switcher-dropdown,.gt2-dashboard-profile>div .gt2-toggle-lo-nightmode{align-items:center;bottom:calc(89px + (var(--font-increment) + 2px)/2);display:flex;height:1.5em;justify-content:center;position:absolute;right:14px;width:1.5em}.gt2-dashboard-profile>div .gt2-toggle-acc-switcher-dropdown .gt2-icon,.gt2-dashboard-profile>div .gt2-toggle-lo-nightmode .gt2-icon{color:var(--color-accent);height:1em;width:1em}.gt2-dashboard-profile>div .gt2-toggle-acc-switcher-dropdown:hover,.gt2-dashboard-profile>div .gt2-toggle-lo-nightmode:hover{cursor:pointer}.gt2-dashboard-profile>div .gt2-toggle-acc-switcher-dropdown:hover .gt2-icon-hover-dummy,.gt2-dashboard-profile>div .gt2-toggle-lo-nightmode:hover .gt2-icon-hover-dummy{opacity:.1}.gt2-dashboard-profile>div .gt2-toggle-acc-switcher-dropdown div,.gt2-dashboard-profile>div .gt2-toggle-lo-nightmode div{height:34.75px;width:34.75px}.gt2-dashboard-profile>div .gt2-toggle-acc-switcher-dropdown svg,.gt2-dashboard-profile>div .gt2-toggle-lo-nightmode svg{fill:var(--color-gray-light);height:18.75px;width:18.75px}.gt2-dashboard-profile>div .gt2-stats{margin-top:calc(var(--font-increment)*-2);padding:16px}.gt2-dashboard-profile>div .gt2-stats ul{display:table;margin:0;padding:0;width:100%}.gt2-dashboard-profile>div .gt2-stats ul li{display:table-cell;list-style:none;width:1%}.gt2-dashboard-profile>div .gt2-stats ul li a{display:flex;flex-direction:column}.gt2-dashboard-profile>div .gt2-stats ul li a span:first-child{color:var(--color-gray);font-size:calc(13px + var(--font-increment));font-weight:700;transition:color .15s ease-in-out}.gt2-dashboard-profile>div .gt2-stats ul li a span:nth-child(2){color:var(--color-accent);font-size:calc(19px + var(--font-increment));font-weight:700;line-height:1;padding-top:3px}.gt2-dashboard-profile>div .gt2-stats ul li a:hover span:first-child{color:var(--color-accent)}.gt2-sidebar-notice{background-color:var(--color-elem);border:1px solid var(--color-gray-dark);color:var(--color-text)}.gt2-sidebar-notice a,.gt2-sidebar-notice a:link,.gt2-sidebar-notice a:visited{color:var(--color-accent);text-decoration-line:none}.gt2-sidebar-notice a:hover,.gt2-sidebar-notice a:link:hover,.gt2-sidebar-notice a:visited:hover{text-decoration-line:underline}.gt2-sidebar-notice .gt2-sidebar-notice-header{border-bottom:1px solid var(--color-gray-dark)!important;font-size:calc(19px + var(--font-increment));font-weight:800;position:relative}.gt2-sidebar-notice .gt2-sidebar-notice-close{align-items:center;display:flex;font-size:calc(19px + var(--font-increment));height:1.5em;justify-content:center;position:absolute;right:10px;top:10px;width:1.5em}.gt2-sidebar-notice .gt2-sidebar-notice-close .gt2-icon{color:var(--color-accent);height:1em;width:1em}.gt2-sidebar-notice .gt2-sidebar-notice-close:hover{cursor:pointer}.gt2-sidebar-notice .gt2-sidebar-notice-close:hover .gt2-icon-hover-dummy{opacity:.1}.gt2-sidebar-notice .gt2-sidebar-notice-content{text-align:center}.gt2-sidebar-notice>div:not(.gt2-sidebar-notice-close){padding:10px 15px}.gt2-sidebar-notice.gt2-update-notice .gt2-sidebar-notice-content svg{background-color:green;border:3.5px solid green;border-radius:9999px;fill:#fff;height:1.5rem;margin-right:5px;position:absolute;transform:translateY(50%)}.gt2-dashboard-profile a,a.gt2-trend{text-decoration:none}.gt2-dashboard-profile a:link,.gt2-dashboard-profile a:visited,a.gt2-trend:link,a.gt2-trend:visited{color:unset}.gt2-sidebar-element-trends section>div>div>div:first-child,.gt2-trends-handled>div>div>div:first-child{padding-right:5px}.gt2-sidebar-element-trends section>div>div>div[role=button],.gt2-trends-handled>div>div>div[role=button]{border-radius:unset}.gt2-sidebar-element-trends section>div>div>div:nth-child(n+3),.gt2-trends-handled>div>div>div:nth-child(n+3){border-top:1px solid var(--color-gray-dark)!important}.gt2-acc-switcher-active #layers>div:nth-child(2)>div>div>div:nth-child(2){bottom:unset!important;right:unset!important}.gt2-acc-switcher-active #layers>div:nth-child(2)>div>div>div:nth-child(2)>div>div:nth-child(2)>div>div>div>svg{bottom:unset!important;fill:var(--color-elem);filter:drop-shadow(var(--color-shadow) .25px -2px 1px);left:unset!important;position:absolute;right:5px!important;top:-11px!important;transform:unset!important}.gt2-acc-switcher-active #layers>div:nth-child(2)>div>div>div:nth-child(2)>div>div:nth-child(2)>div>div>div>div>div{padding:0}body[data-promote-url^=\"/i/tfb/v1/quick_promote\"]{background-color:var(--color-elem)!important}body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .QuoteTweet{border-color:var(--color-gray)}body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ep-InlineSignupButton,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ep-ViewAllEngagementsButton{background-color:#55acee!important;color:#fff!important}body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ep-Campaign,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ep-DetailedEngagementsSection{border-color:var(--color-gray-dark)}body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ProfileTweet-originalAuthor b,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .QuoteTweet-text,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .QuoteTweet-text b,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .QuoteTweet-text s,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .QuoteTweet-text span,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ep-MetricName,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ep-MetricValue span,body[data-promote-url^=\"/i/tfb/v1/quick_promote\"] .ep-SectionTitle{color:var(--color-text)!important}body[data-payment-endpoint-path]{background-color:var(--color-elem)!important}body[data-payment-endpoint-path] .as-Label,body[data-payment-endpoint-path] .as-SelectContainer{color:var(--color-text)}body[data-payment-endpoint-path] .as-Label option,body[data-payment-endpoint-path] .as-SelectContainer option{background-color:var(--color-elem)}body[data-page-type=home] [data-testid=primaryColumn]>div>div>div:nth-child(2)>nav{border-bottom-width:0}body[data-page-pathname^=\"i/moment_maker\"] .gt2-left-sidebar-container,body[data-page-type=messages] .gt2-left-sidebar-container{display:none}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section,body[data-page-type=messages] main>div>div>div>section{border-bottom-width:1px;margin-bottom:10px;max-width:unset}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:nth-last-child(2),body[data-page-type=messages] main>div>div>div>section:nth-last-child(2){width:40%}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation],body[data-page-type=messages] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation]{border-bottom:1px solid var(--color-gray-dark)!important}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation]>div>div:nth-child(2)>div>div:first-child>div:first-child>div,body[data-page-type=messages] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation]>div>div:nth-child(2)>div>div:first-child>div:first-child>div{overflow-x:hidden}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation][aria-selected=true],body[data-page-type=messages] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation][aria-selected=true]{background-color:var(--color-elem-sel)}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation][aria-selected=true]+div,body[data-page-type=messages] main>div>div>div>section:nth-last-child(2) div[data-testid=conversation][aria-selected=true]+div{border-right-width:4px}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:last-child,body[data-page-type=messages] main>div>div>div>section:last-child{width:60%}body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:last-child>div,body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:last-child>div>div>div,body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:last-child>div>div>div:first-child>div>div>div>div,body[data-page-pathname^=\"i/moment_maker\"] main>div>div>div>section:last-child>div>div>div:nth-child(2)>div>div>div:not([style])>div>div>div,body[data-page-type=messages] main>div>div>div>section:last-child>div,body[data-page-type=messages] main>div>div>div>section:last-child>div>div>div,body[data-page-type=messages] main>div>div>div>section:last-child>div>div>div:first-child>div>div>div>div,body[data-page-type=messages] main>div>div>div>section:last-child>div>div>div:nth-child(2)>div>div>div:not([style])>div>div>div{margin:unset;max-width:unset}body[data-page-type=messages] div[data-testid=primaryColumn]{margin-left:0!important}body[data-page-type=messages] [data-testid=xchatEmbedRoute]{height:calc(100dvh - 78px)!important}body[data-page-pathname=\"messages/settings\"] main>div>div>div>section:last-child>div:nth-child(2)>div>div>div{border-bottom:1px solid var(--color-gray-dark)!important}body[data-page-pathname^=\"messages/\"][data-page-pathname*=\"/info\"] main>div>div>div>section:last-child>div:nth-child(2)>div>div>div>div:nth-child(2)>:empty,body[data-page-pathname^=\"messages/\"][data-page-pathname*=\"/info\"] main>div>div>div>section:last-child>div:nth-child(2)>div>div>div>div:nth-child(3)>:empty{margin:unset}body[data-page-pathname^=\"messages/\"][data-page-pathname*=\"/info\"] main>div>div>div>section:last-child>div:nth-child(2)>div>div>div>div:nth-child(2)>:not(:empty),body[data-page-pathname^=\"messages/\"][data-page-pathname*=\"/info\"] main>div>div>div>section:last-child>div:nth-child(2)>div>div>div>div:nth-child(3)>:not(:empty){border-bottom:1px solid var(--color-gray-dark)!important}body[data-page-pathname^=\"i/moment_maker\"] section{background-color:var(--color-elem)}body[data-page-type=home] div[data-testid=primaryColumn] section>h1+div>div>div:not([class])>div:first-child:last-child>div[role=button]:first-child:last-child>div:first-child:last-child>div[dir]:first-child:last-child,body[data-page-type=search] div[data-testid=primaryColumn] section>h1+div>div>div:not([class])>div:first-child:last-child>div[role=button]:first-child:last-child>div:first-child:last-child>div[dir]:first-child:last-child{padding:30px 0}body[data-page-type=home] div[data-testid=primaryColumn] section>h1+div>div>div:not([class])>div:first-child:last-child>div[role=button]:first-child:last-child>div:first-child:last-child>div[dir]:first-child:last-child>span,body[data-page-type=search] div[data-testid=primaryColumn] section>h1+div>div>div:not([class])>div:first-child:last-child>div[role=button]:first-child:last-child>div:first-child:last-child>div[dir]:first-child:last-child>span{font-weight:700}body[data-page-error] main>div>div>div{display:inline}body[data-page-error] main>div>div>div .gt2-left-sidebar-container{float:left;position:relative!important}body[data-page-error] main>div>div>div .gt2-left-sidebar-container+div{background-color:var(--color-elem);float:left;margin:0 10px;width:var(--gt2-main-width)}body[data-page-type=profile] div[data-testid=primaryColumn]>div>div:first-child h2{padding:0}body[data-page-type=profile]:has(main :is([data-testid=UserName],[data-testid=emptyState])) .gt2-dashboard-profile{display:none}body[data-page-type=profile].gt2-profile-not-found [data-testid=emptyState]{margin:unset;max-width:unset}body[data-page-type=profile].gt2-profile-not-found [data-testid=emptyState]>div{text-align:center}body[data-page-type=profile].gt2-profile-not-found [data-testid=emptyState]>div:first-child{font-size:calc(22px + var(--font-increment));font-weight:700;line-height:unset}#layers [data-testid=Dropdown] [role=menuitem][href$=\"/topics\"] span,#layers [data-testid=Dropdown] [role=menuitem][href$=\"/topics\"]~* span{font-weight:400}.profile-youre-blocked .gt2-blocked-profile-description,.profile-youre-blocked .gt2-blocked-profile-items{margin-bottom:10px}.profile-youre-blocked .gt2-blocked-profile-description a,.profile-youre-blocked .gt2-blocked-profile-description a:link,.profile-youre-blocked .gt2-blocked-profile-description a:visited,.profile-youre-blocked .gt2-blocked-profile-items a,.profile-youre-blocked .gt2-blocked-profile-items a:link,.profile-youre-blocked .gt2-blocked-profile-items a:visited{color:var(--color-accent);text-decoration-line:none}.profile-youre-blocked .gt2-blocked-profile-description a:hover,.profile-youre-blocked .gt2-blocked-profile-description a:link:hover,.profile-youre-blocked .gt2-blocked-profile-description a:visited:hover,.profile-youre-blocked .gt2-blocked-profile-items a:hover,.profile-youre-blocked .gt2-blocked-profile-items a:link:hover,.profile-youre-blocked .gt2-blocked-profile-items a:visited:hover{text-decoration-line:underline}.profile-youre-blocked .gt2-blocked-profile-description{color:var(--color-text);white-space:pre-wrap}.profile-youre-blocked .gt2-blocked-profile-items{color:var(--color-gray-light);display:inline}.profile-youre-blocked .gt2-blocked-profile-items>*{align-items:center;display:inline-flex;margin-right:10px}.profile-youre-blocked .gt2-blocked-profile-items svg{height:1.25em;margin-right:5px}.profile-youre-blocked .gt2-blocked-profile-ff a{color:var(--color-gray-light);margin-right:20px;pointer-events:none;text-decoration:none}.profile-youre-blocked .gt2-blocked-profile-ff a span{color:var(--color-text);font-weight:700}.profile-youre-blocked .gt2-blocked-profile-followers-you-follow{color:var(--color-gray-light);display:flex;font-size:calc(13px + var(--font-increment));margin-top:10px;text-decoration-line:none}.profile-youre-blocked .gt2-blocked-profile-followers-you-follow:hover{text-decoration-line:underline}.profile-youre-blocked .gt2-blocked-profile-followers-you-follow>img{border:1px solid var(--color-bg);border-radius:9999px;height:20px;position:relative;width:20px}.profile-youre-blocked .gt2-blocked-profile-followers-you-follow>img:first-child{z-index:2}.profile-youre-blocked .gt2-blocked-profile-followers-you-follow>img:nth-child(2){margin-left:-10px;z-index:1}.profile-youre-blocked .gt2-blocked-profile-followers-you-follow>img:nth-child(3){margin-left:-10px}.profile-youre-blocked .gt2-blocked-profile-followers-you-follow>img:last-of-type{margin-right:10px}.gt2-search-overflow-hider{background-color:var(--color-bg);display:none;height:9px;position:fixed;top:47px;width:calc(var(--gt2-main-width) + var(--scrollbar-width));z-index:1}body[data-page-type=search] .gt2-search-overflow-hider{display:block}body[data-page-type=search] div[data-testid=primaryColumn]{border-top-width:0!important}body[data-page-type=search] div[data-testid=primaryColumn]>div>div:first-child{background-color:var(--color-elem);border-top:1px solid var(--color-gray-dark)!important;position:sticky;top:56px;transition:top .2s ease-in-out}body[data-page-type=search] .gt2-right-sidebar{order:-1}body[data-page-type=search] .gt2-right-sidebar+div{border-bottom-width:0!important;margin-bottom:0!important;order:-3}body[data-page-type=search] .gt2-right-sidebar+div+div{order:-2}body[data-page-pathname=search].gt2-scrolled-down div[data-testid=primaryColumn]>div>div:first-child{top:-51px}body[data-page-pathname=explore].gt2-scrolled-down div[data-testid=primaryColumn]>div>div:first-child{top:2px}body[data-page-pathname=search] .gt2-right-sidebar+div{border-bottom-left-radius:0!important;border-bottom-right-radius:0!important}body[data-page-pathname=search] .gt2-right-sidebar+div>div{margin-bottom:0!important}body[data-page-pathname=search] .gt2-right-sidebar+div+div{border-top-left-radius:0!important;border-top-right-radius:0!important}body[data-page-pathname=search] .gt2-right-sidebar+div+div,body[data-page-pathname=search] .gt2-right-sidebar+div+div>div{border-top-width:0!important}body[data-page-type=settings] main section[aria-labelledby=detail-header]>div:last-child,body[data-page-type=settings] main section[aria-labelledby=root-header]>div:last-child{margin-bottom:0}body[data-page-type=settings] main section[aria-labelledby=root-header]{border-bottom-width:1px;border-right-width:0;box-shadow:1px 0 0 var(--color-gray-dark);max-height:calc(100vh - 66px);overflow-y:auto;overscroll-behavior:contain;position:fixed}body[data-page-type=settings] main section[aria-labelledby=root-header]>div:first-child{position:sticky;top:0;z-index:1}body[data-page-type=settings] main section[aria-labelledby=root-header] [role=tablist] a:not(.gt2-toggle-settings){border-bottom:1px solid var(--color-gray-dark)!important}body[data-page-type=settings] main section[aria-labelledby=detail-header]{border-bottom-width:1px;border-left-width:1px;height:-moz-max-content;height:max-content;margin-bottom:10px}body[data-page-type=settings] main section[aria-labelledby=detail-header] a:last-child,body[data-page-type=settings] main section[aria-labelledby=detail-header] a[href=\"/settings/contacts\"],body[data-page-type=settings] main section[aria-labelledby=detail-header] a[href=\"/settings/location_information\"]{border-bottom-width:0}body[data-page-type=settings] main section[aria-labelledby=detail-header]>div:last-child:not(.gt2-settings)>:not(:first-child),body[data-page-type=settings] main section[aria-labelledby=detail-header]>div:last-child:not(.gt2-settings)>div:not([class*=\" \"])>:not(:first-child){border-top:1px solid var(--color-gray-dark)!important}body[data-page-type=settings] main section[aria-labelledby=detail-header]>div:last-child:not(.gt2-settings)>:first-child:empty,body[data-page-type=settings] main section[aria-labelledby=detail-header]>div:last-child:not(.gt2-settings)>:not(:first-child):empty,body[data-page-type=settings] main section[aria-labelledby=detail-header]>div:last-child:not(.gt2-settings)>div:not([class*=\" \"])>:first-child:empty,body[data-page-type=settings] main section[aria-labelledby=detail-header]>div:last-child:not(.gt2-settings)>div:not([class*=\" \"])>:not(:first-child):empty{background-color:var(--color-elem-sel);height:8px;margin:unset!important}body[data-page-type=settings] main section[aria-labelledby=detail-header] [role=tablist]{background-color:var(--color-elem)}body[data-page-type=settings] main section[aria-labelledby=detail-header]>nav+div>div:first-child{border-bottom-width:0}body[data-page-type=settings] .gt2-toggle-settings{background-color:var(--color-elem);box-sizing:border-box;color:var(--color-text);font-size:calc(15px + var(--font-increment));text-decoration:none}body[data-page-type=settings] .gt2-toggle-settings div{display:flex;justify-content:space-between;padding:12px 15px;width:inherit}body[data-page-type=settings] .gt2-toggle-settings svg{height:calc(1.25em + var(--font-increment));width:calc(1.25em + var(--font-increment))}body[data-page-type=settings] .gt2-toggle-settings:hover{background-color:var(--color-elem-sel);cursor:pointer}body[data-page-type=settings][data-page-pathname=\"settings/gt2\"] main section[aria-labelledby=root-header]>div:nth-child(2)>div>div:not(:empty),body[data-page-type=settings][data-page-pathname=\"settings/gt2\"] main section[aria-labelledby=root-header]>div:nth-child(2)>div>div:not(:empty)>div:not(:empty){background-color:var(--color-elem)}body[data-page-type=settings][data-page-pathname=\"settings/gt2\"] main section[aria-labelledby=root-header]>div:nth-child(2)>div>div:not(:empty)>div:not(:empty)>div:nth-child(2),body[data-page-type=settings][data-page-pathname=\"settings/gt2\"] main section[aria-labelledby=root-header]>div:nth-child(2)>div>div:not(:empty)>div:nth-child(2){border-right-width:0}body[data-page-type=settings][data-page-pathname=\"settings/gt2\"] .gt2-toggle-settings{background-color:var(--color-elem-sel)}body[data-page-type=settings][data-page-pathname=\"settings/gt2\"] .gt2-toggle-settings div{border-right:2px solid var(--color-accent)}body[data-page-type=settings] .gt2-settings:not(.gt2-hidden)~*{display:none}body[data-page-type=settings] .gt2-setting,body[data-page-type=settings] .gt2-settings-header,body[data-page-type=settings] .gt2-settings-sub-header{background-color:var(--color-elem);box-sizing:border-box;color:var(--color-text)}body[data-page-type=settings] .gt2-setting:not(:last-child),body[data-page-type=settings] .gt2-settings-header:not(:last-child),body[data-page-type=settings] .gt2-settings-sub-header:not(:last-child){border-bottom:1px solid var(--color-gray-dark)!important}body[data-page-type=settings] .gt2-settings-header{align-items:center;display:flex;height:53px;padding:0 15px}body[data-page-type=settings] .gt2-settings-header .gt2-settings-back{align-items:center;display:flex;display:none;height:1.5em;height:39px;justify-content:center;margin-left:-4px;margin-right:18px;position:absolute;position:relative;width:1.5em;width:39px}body[data-page-type=settings] .gt2-settings-header .gt2-settings-back .gt2-icon{color:var(--color-accent);height:1em;width:1em}body[data-page-type=settings] .gt2-settings-header .gt2-settings-back:hover{cursor:pointer}body[data-page-type=settings] .gt2-settings-header .gt2-settings-back:hover .gt2-icon-hover-dummy{opacity:.1}body[data-page-type=settings] .gt2-settings-header .gt2-settings-back svg{height:20px;width:20px}body[data-page-type=settings] .gt2-settings-header,body[data-page-type=settings] .gt2-settings-sub-header{font-size:calc(19px + var(--font-increment))!important;font-weight:800}body[data-page-type=settings] .gt2-settings-sub-header{line-height:1.3135em;padding:10px 15px}body[data-page-type=settings] .gt2-settings-separator{background-color:var(--color-elem-sel);border-bottom:1px solid var(--color-gray-dark)!important;height:8px}body[data-page-type=settings] .gt2-setting{padding:15px}body[data-page-type=settings] .gt2-setting>div{display:flex;justify-content:space-between}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle{align-items:center;display:flex;justify-content:center;width:20px}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle:not(.gt2-disabled){cursor:pointer}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle:not(.gt2-disabled):hover div:first-child{opacity:.1}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle .gt2-icon-hover-dummy{background-color:var(--color-gray)}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle div:nth-child(2){border:2px solid var(--color-gray);border-radius:4px;box-sizing:border-box;display:flex;height:20px;transition:all .2s ease-in-out;width:20px}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle svg{height:auto;opacity:0;fill:#fff}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle.gt2-active div:nth-child(2){background-color:var(--color-accent);border-color:var(--color-accent)}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle.gt2-active svg{opacity:1}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle.gt2-disabled{cursor:not-allowed}body[data-page-type=settings] .gt2-setting .gt2-setting-toggle.gt2-disabled.gt2-active div:nth-child(2){background-color:var(--color-gray-dark);border-color:var(--color-gray-dark)}body[data-page-type=settings] .gt2-setting .gt2-setting-radios{flex-direction:column;margin-top:5px}body[data-page-type=settings] .gt2-setting .gt2-setting-radio{align-items:center;cursor:pointer;display:flex;padding:5px 0}body[data-page-type=settings] .gt2-setting .gt2-setting-radio>div{border:2px solid var(--color-gray);border-radius:50%;box-sizing:border-box;flex-shrink:0;height:20px;margin-right:10px;transition:border .1s ease-in-out;width:20px}body[data-page-type=settings] .gt2-setting .gt2-setting-radio:focus-visible>div,body[data-page-type=settings] .gt2-setting .gt2-setting-radio:hover>div{border-color:var(--color-accent)}body[data-page-type=settings] .gt2-setting .gt2-setting-radio.gt2-active>div{border:6px solid var(--color-accent)}body[data-page-type=settings] .gt2-setting .gt2-setting-radio small{color:var(--color-gray-light);display:block;font-size:calc(13px + var(--font-increment))}body[data-page-type=settings] .gt2-setting .gt2-setting-input{backface-visibility:hidden;border:1px solid var(--color-gray-dark-2);border-radius:4px;margin-top:10px;padding:4px}body[data-page-type=settings] .gt2-setting .gt2-setting-input:focus-within{border-color:var(--color-accent);box-shadow:var(--color-accent) 0 0 0 1px}body[data-page-type=settings] .gt2-setting .gt2-setting-input input{-webkit-appearance:none;-moz-appearance:none;appearance:none;background:transparent;border:unset;color:var(--color-text);font-family:inherit;font-size:calc(20px + var(--font-increment));outline-style:none;width:100%}body[data-page-type=settings] .gt2-setting .gt2-setting-input input[type=number]{-webkit-appearance:auto;-moz-appearance:auto;appearance:auto}body[data-page-type=settings] .gt2-setting .gt2-setting-input[data-setting-name=fontStrokeValue]{align-items:center;width:100px}body[data-page-type=settings] .gt2-setting>span{color:var(--color-gray-light);display:block;font-size:calc(13px + var(--font-increment));padding-top:10px;white-space:pre-line}body[data-page-type=settings] .gt2-setting:last-child{border-bottom:unset}body[data-page-type=settings] .gt2-setting .gt2-settings-multi-selection{margin-top:12.5px}body[data-page-type=settings] .gt2-setting .gt2-settings-multi-selection .gt2-settings-selection-header{margin:5px 0 10px}body[data-page-type=settings] .gt2-setting .gt2-settings-multi-selection [data-setting-name]{display:flex;flex-direction:column;font-size:calc(13px + var(--font-increment))}body[data-page-type=settings] .gt2-setting .gt2-settings-multi-selection [data-setting-name]:first-child:last-child{flex-grow:1}body[data-page-type=settings] .gt2-setting .gt2-settings-multi-selection [data-setting-name]>div{display:flex;margin-left:auto}body[data-page-type=settings] .gt2-setting .gt2-settings-multi-selection [data-setting-name]>div:not(:last-child){margin-bottom:12.5px}body[data-page-type=settings] .gt2-setting .gt2-settings-multi-selection [data-setting-name]>div>span{margin-right:10px}body[data-page-type=settings] .gt2-setting .gt2-color-override-pickr{margin-top:12.5px;opacity:1;visibility:visible;width:auto}body[data-page-type=settings] .gt2-setting .gt2-color-override-pickr,body[data-page-type=settings] .gt2-setting .gt2-color-override-pickr input{background-color:transparent;border:1px solid var(--color-gray-dark-2);border-radius:4px;box-shadow:unset;color:var(--color-text);font-family:inherit;font-size:calc(15px + var(--font-increment))}body[data-page-type=settings] .gt2-setting .gt2-color-override-pickr .pcr-type.active{background-color:var(--color-accent);color:var(--color-text-2)}body[data-page-type=tweet] .gt2-search-overflow-hider{display:block}body[data-page-type=tweet] div[data-testid=primaryColumn]{border-top-width:0!important}body[data-page-type=tweet] div[data-testid=primaryColumn]>div>div:first-child{border-top:1px solid var(--color-gray-dark)!important;position:sticky;top:56px}body[data-page-type=tweet] div[data-testid=primaryColumn]>div>div:nth-child(2){position:relative;top:0}body[data-page-type=tweet].gt2-opt-hide-more-tweets .gt2-timeline-elem-more-tweets-header,body[data-page-type=tweet].gt2-opt-hide-more-tweets .gt2-timeline-elem-more-tweets-header~*{display:none}[data-testid=\"card.layoutSmall.media\"]+a{display:flex;justify-content:center;width:100%}[data-testid=\"card.layoutSmall.media\"]+a,[data-testid=\"card.layoutSmall.media\"]+a:link,[data-testid=\"card.layoutSmall.media\"]+a:visited{color:var(--color-accent);text-decoration-line:none}.gt2-tweet-source{color:var(--color-user)}.gt2-tweet-source a,.gt2-tweet-source a:link,.gt2-tweet-source a:visited{color:var(--color-accent);text-decoration-line:none}.gt2-tweet-source a:hover,.gt2-tweet-source a:link:hover,.gt2-tweet-source a:visited:hover{text-decoration-line:underline}.gt2-tweet-source:before{color:var(--color-gray-light);content:\"\\00B7\";padding:0 5px}"
    return name => name === "css" ? css : original(name)
})(GM_getResourceText));
