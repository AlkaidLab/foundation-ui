import { canonicalLocale } from '../locale/texts/resolve.js'

const T = {
  zh: {
    right: '右键点托盘图标', rightHint: '右键点一下就弹出这个菜单。',
    click: '单击托盘图标', clickHint: '默认打开主窗口(和以前一样)。', double: '双击托盘图标', doubleHint: '默认没有动作。',
    wait: '设了双击动作后,单击会等一个双击间隔(约半秒)再执行,这样双击不会先触发单击。',
    names: { v1: '紧凑列表', v2: '状态卡 + 列表', v3: '快捷面板', panel: '打开主窗口', none: '没有动作' },
    descs: { v1: '常用项在上,其余收进「工具 / 设置 / 帮助」', v2: '顶部是主机、串流、显示器、更新的状态卡', v3: '砖和滑块自己选、自己排,左右翻页', panel: '显示面板的主窗口', none: '' },
    layout: '快捷面板', tilesHint: '砖选哪些、怎么排;只有快捷面板有砖。',
    sliders: '滑块', slidersHint: '三个菜单都有这几个滑块,按这个顺序;拖动时数值跟着走,松手生效。',
    density: '托盘密度', densityHint: '触控密度的行、砖、滑块更大,按下时有涟漪,可以滑动关闭、从左边缘滑动返回、长按砖进入编辑。',
    densities: { auto: '自动', standard: '标准', touch: '触控' }, densityDescs: { auto: '手指或笔点开、或平板姿态时用触控', standard: '鼠标和键盘的大小', touch: '始终用触控大小' },
    native: '始终使用系统原生菜单', nativeHint: '托盘的菜单窗口出问题时可以打开它;原生菜单的条目和这三个菜单完全一致。',
  },
  en: {
    right: 'Right-click the tray icon', rightHint: 'A right click opens this menu.',
    click: 'Click the tray icon', clickHint: 'Opens the main window by default (as before).', double: 'Double-click the tray icon', doubleHint: 'Does nothing by default.',
    wait: 'With a double-click action set, a single click waits for one double-click interval (about half a second) before it runs, so a double click does not trigger the single click first.',
    names: { v1: 'Compact list', v2: 'Status card + list', v3: 'Quick panel', panel: 'Open main window', none: 'Do nothing' },
    descs: { v1: 'The common items first, the rest under Tools / Settings / Help', v2: 'A status card with the host, streams, display and update on top', v3: 'Tiles and sliders you pick and order, pages side to side', panel: 'Shows the Panel window', none: '' },
    layout: 'Quick panel', tilesHint: 'Which tiles, in which order. Only the quick panel has tiles.',
    sliders: 'Sliders', slidersHint: 'All three menus show these sliders in this order; the value follows your finger and applies when you let go.',
    density: 'Tray density', densityHint: 'Touch density makes rows, tiles and sliders larger, ripples under the finger, swipe down to close, swipe in from the left edge to go back, and press and hold a tile to edit.',
    densities: { auto: 'Auto', standard: 'Standard', touch: 'Touch' }, densityDescs: { auto: 'Touch when a finger or a pen opens it, or in slate posture', standard: 'The size for a mouse and keyboard', touch: 'Always the touch size' },
    native: 'Always use the system menu', nativeHint: 'Turn this on if the tray menu window misbehaves; the native menu has exactly the same items as the three menus.',
  },
  ja: {
    right: 'トレイアイコンを右クリック', rightHint: '右クリックでこのメニューを開きます。',
    click: 'トレイアイコンをクリック', clickHint: '既定ではメインウィンドウを開きます(従来どおり)。', double: 'トレイアイコンをダブルクリック', doubleHint: '既定では何もしません。',
    wait: 'ダブルクリックの動作を設定すると、シングルクリックはダブルクリックの間隔(約 0.5 秒)待ってから実行されます。',
    names: { v1: 'コンパクトリスト', v2: 'ステータスカード + リスト', v3: 'クイックパネル', panel: 'メインウィンドウを開く', none: '何もしない' },
    descs: { v1: 'よく使う項目を上に、残りはツール/設定/ヘルプへ', v2: 'ホスト・ストリーム・ディスプレイ・更新のステータスカード', v3: 'タイルとスライダーを自分で選んで並べ替え、横にページ送り', panel: 'パネルのウィンドウを表示', none: '' },
    layout: 'クイックパネル', tilesHint: 'タイルの選択と並び順。タイルがあるのはクイックパネルだけです。',
    sliders: 'スライダー', slidersHint: '3つのメニューすべてに、この順番でスライダーを表示します。ドラッグ中は値が追従し、離すと適用されます。',
    density: 'トレイの密度', densityHint: 'タッチ密度は行・タイル・スライダーが大きくなり、指の下にリップル、下にスワイプで閉じる、左端からスワイプで戻る、タイルの長押しで編集になります。',
    densities: { auto: '自動', standard: '標準', touch: 'タッチ' }, densityDescs: { auto: '指やペンで開いたとき、またはスレート姿勢のときタッチ', standard: 'マウスとキーボード向けの大きさ', touch: '常にタッチの大きさ' },
    native: '常にシステムのメニューを使う', nativeHint: 'トレイのメニューウィンドウに問題がある場合にオンにします。項目は 3 つのメニューと同じです。',
  },

  "zh_TW": {
    "right": "在系統匣圖示上按右鍵",
    "click": "按一下系統匣圖示",
    "clickHint": "預設開啟主視窗。",
    "double": "按兩下系統匣圖示",
    "doubleHint": "預設不執行任何動作。",
    "wait": "設定按兩下動作後，按一下會稍候執行，以辨識第二次點擊。",
    "names": {
      "v1": "精簡清單",
      "v2": "狀態卡與清單",
      "v3": "快捷面板",
      "panel": "開啟主視窗",
      "none": "不執行動作"
    },
    "descs": {
      "v1": "常用項目列在最前面",
      "v2": "在清單上方顯示主機狀態",
      "v3": "可自訂圖塊與滑桿的順序"
    },
    "layout": "快捷面板",
    "tilesHint": "選擇並排列快捷面板的圖塊。",
    "sliders": "滑桿",
    "slidersHint": "三種選單共用此順序，放開滑桿即套用。",
    "density": "系統匣選單密度",
    "densityHint": "觸控模式會放大控制項，支援滑動與長按。",
    "densities": {
      "auto": "自動",
      "standard": "標準",
      "touch": "觸控"
    },
    "densityDescs": {
      "auto": "使用觸控筆、手指或平板模式時放大",
      "standard": "適合滑鼠與鍵盤",
      "touch": "一律使用觸控尺寸"
    },
    "native": "一律使用系統選單",
    "nativeHint": "自訂選單顯示異常時可啟用此選項。"
  },
  "de": {
    "right": "Rechtsklick auf das Taskleistensymbol",
    "click": "Einfachklick",
    "clickHint": "Öffnet standardmäßig das Hauptfenster.",
    "double": "Doppelklick",
    "doubleHint": "Standardmäßig ohne Aktion.",
    "wait": "Bei aktivem Doppelklick wird der Einfachklick kurz verzögert.",
    "names": {
      "v1": "Kompakte Liste",
      "v2": "Statuskarte und Liste",
      "v3": "Schnellzugriff",
      "panel": "Hauptfenster öffnen",
      "none": "Keine Aktion"
    },
    "descs": {
      "v1": "Häufige Aktionen zuerst",
      "v2": "Hoststatus über der Liste",
      "v3": "Anpassbare Kacheln und Regler"
    },
    "layout": "Schnellzugriff",
    "tilesHint": "Kacheln auswählen und anordnen.",
    "sliders": "Schieberegler",
    "slidersHint": "Die Reihenfolge gilt für alle drei Menüs. Änderungen werden beim Loslassen übernommen.",
    "density": "Menüdichte",
    "densityHint": "Im Touchmodus sind die Bedienelemente größer und unterstützen Wischgesten und langes Drücken.",
    "densities": {
      "auto": "Automatisch",
      "standard": "Standard",
      "touch": "Touch"
    },
    "densityDescs": {
      "auto": "Für Finger, Stift und Tabletmodus",
      "standard": "Für Maus und Tastatur",
      "touch": "Immer große Bedienelemente"
    },
    "native": "Immer das Systemmenü verwenden",
    "nativeHint": "Bei Problemen mit dem benutzerdefinierten Menü aktivieren."
  },
  "fr": {
    "right": "Clic droit sur l’icône de notification",
    "click": "Simple clic",
    "clickHint": "Ouvre la fenêtre principale par défaut.",
    "double": "Double clic",
    "doubleHint": "Aucune action par défaut.",
    "wait": "Si le double clic est configuré, le simple clic est légèrement retardé.",
    "names": {
      "v1": "Liste compacte",
      "v2": "Carte d’état et liste",
      "v3": "Panneau rapide",
      "panel": "Ouvrir la fenêtre principale",
      "none": "Aucune action"
    },
    "descs": {
      "v1": "Actions fréquentes en premier",
      "v2": "État de l’hôte au-dessus de la liste",
      "v3": "Tuiles et curseurs personnalisables"
    },
    "layout": "Panneau rapide",
    "tilesHint": "Choisissez les tuiles et leur ordre.",
    "sliders": "Curseurs",
    "slidersHint": "L’ordre s’applique aux trois menus. Relâchez pour appliquer la valeur.",
    "density": "Densité du menu",
    "densityHint": "Le mode tactile agrandit les commandes et prend en charge le balayage et l’appui prolongé.",
    "densities": {
      "auto": "Automatique",
      "standard": "Standard",
      "touch": "Tactile"
    },
    "densityDescs": {
      "auto": "Pour le doigt, le stylet ou le mode tablette",
      "standard": "Pour la souris et le clavier",
      "touch": "Toujours utiliser la taille tactile"
    },
    "native": "Toujours utiliser le menu système",
    "nativeHint": "À activer en cas de problème avec le menu personnalisé."
  },
  "es": {
    "right": "Clic derecho en el icono de la bandeja",
    "click": "Un clic",
    "clickHint": "Abre la ventana principal de forma predeterminada.",
    "double": "Doble clic",
    "doubleHint": "Sin acción de forma predeterminada.",
    "wait": "Al configurar el doble clic, el clic sencillo se retrasa un instante.",
    "names": {
      "v1": "Lista compacta",
      "v2": "Tarjeta de estado y lista",
      "v3": "Panel rápido",
      "panel": "Abrir ventana principal",
      "none": "Sin acción"
    },
    "descs": {
      "v1": "Acciones frecuentes primero",
      "v2": "Estado del anfitrión sobre la lista",
      "v3": "Mosaicos y controles personalizables"
    },
    "layout": "Panel rápido",
    "tilesHint": "Elige los mosaicos y su orden.",
    "sliders": "Controles deslizantes",
    "slidersHint": "Los tres menús usan este orden. Suelta el control para aplicar el valor.",
    "density": "Densidad del menú",
    "densityHint": "El modo táctil amplía los controles y admite deslizamientos y pulsaciones largas.",
    "densities": {
      "auto": "Automática",
      "standard": "Estándar",
      "touch": "Táctil"
    },
    "densityDescs": {
      "auto": "Para el dedo, el lápiz o el modo tableta",
      "standard": "Para ratón y teclado",
      "touch": "Usar siempre el tamaño táctil"
    },
    "native": "Usar siempre el menú del sistema",
    "nativeHint": "Actívalo si el menú personalizado presenta problemas."
  },
  "it": {
    "right": "Clic destro sull’icona di notifica",
    "click": "Clic singolo",
    "clickHint": "Per impostazione predefinita apre la finestra principale.",
    "double": "Doppio clic",
    "doubleHint": "Nessuna azione predefinita.",
    "wait": "Con il doppio clic configurato, il clic singolo viene ritardato brevemente.",
    "names": {
      "v1": "Elenco compatto",
      "v2": "Scheda di stato ed elenco",
      "v3": "Pannello rapido",
      "panel": "Apri finestra principale",
      "none": "Nessuna azione"
    },
    "descs": {
      "v1": "Prima le azioni frequenti",
      "v2": "Stato dell’host sopra l’elenco",
      "v3": "Riquadri e cursori personalizzabili"
    },
    "layout": "Pannello rapido",
    "tilesHint": "Scegli e ordina i riquadri.",
    "sliders": "Cursori",
    "slidersHint": "L’ordine vale per tutti e tre i menu. Rilascia per applicare il valore.",
    "density": "Densità del menu",
    "densityHint": "La modalità touch ingrandisce i controlli e supporta scorrimenti e pressioni prolungate.",
    "densities": {
      "auto": "Automatica",
      "standard": "Standard",
      "touch": "Touch"
    },
    "densityDescs": {
      "auto": "Per dita, penna o modalità tablet",
      "standard": "Per mouse e tastiera",
      "touch": "Usa sempre la dimensione touch"
    },
    "native": "Usa sempre il menu di sistema",
    "nativeHint": "Attiva in caso di problemi con il menu personalizzato."
  },
  "ko": {
    "right": "트레이 아이콘 오른쪽 클릭",
    "click": "한 번 클릭",
    "clickHint": "기본적으로 메인 창을 엽니다.",
    "double": "두 번 클릭",
    "doubleHint": "기본 동작이 없습니다.",
    "wait": "두 번 클릭 동작을 설정하면 한 번 클릭 동작이 잠시 지연됩니다.",
    "names": {
      "v1": "간단한 목록",
      "v2": "상태 카드와 목록",
      "v3": "빠른 패널",
      "panel": "메인 창 열기",
      "none": "동작 없음"
    },
    "descs": {
      "v1": "자주 쓰는 항목 먼저 표시",
      "v2": "목록 위에 호스트 상태 표시",
      "v3": "타일 및 슬라이더 구성"
    },
    "layout": "빠른 패널",
    "tilesHint": "타일을 선택하고 순서를 변경합니다.",
    "sliders": "슬라이더",
    "slidersHint": "세 메뉴 모두 이 순서를 사용하며 손을 떼면 값이 적용됩니다.",
    "density": "메뉴 밀도",
    "densityHint": "터치 모드에서는 컨트롤이 커지며 밀기와 길게 누르기를 지원합니다.",
    "densities": {
      "auto": "자동",
      "standard": "표준",
      "touch": "터치"
    },
    "densityDescs": {
      "auto": "손가락, 펜 또는 태블릿 모드에서 확대",
      "standard": "마우스 및 키보드용",
      "touch": "항상 터치 크기 사용"
    },
    "native": "항상 시스템 메뉴 사용",
    "nativeHint": "사용자 지정 메뉴에 문제가 있을 때 켜세요."
  },
  "ru": {
    "right": "Правый щелчок по значку в трее",
    "click": "Одинарный щелчок",
    "clickHint": "По умолчанию открывает главное окно.",
    "double": "Двойной щелчок",
    "doubleHint": "По умолчанию без действия.",
    "wait": "При назначенном двойном щелчке одиночный выполняется с небольшой задержкой.",
    "names": {
      "v1": "Компактный список",
      "v2": "Карточка состояния и список",
      "v3": "Быстрая панель",
      "panel": "Открыть главное окно",
      "none": "Без действия"
    },
    "descs": {
      "v1": "Частые действия в начале",
      "v2": "Состояние хоста над списком",
      "v3": "Настраиваемые плитки и ползунки"
    },
    "layout": "Быстрая панель",
    "tilesHint": "Выберите и упорядочьте плитки.",
    "sliders": "Ползунки",
    "slidersHint": "Порядок общий для трёх меню. Значение применяется при отпускании.",
    "density": "Плотность меню",
    "densityHint": "Сенсорный режим увеличивает элементы и поддерживает смахивания и долгие нажатия.",
    "densities": {
      "auto": "Авто",
      "standard": "Стандартная",
      "touch": "Сенсорная"
    },
    "densityDescs": {
      "auto": "Для пальца, пера и режима планшета",
      "standard": "Для мыши и клавиатуры",
      "touch": "Всегда крупные элементы"
    },
    "native": "Всегда использовать системное меню",
    "nativeHint": "Включите при проблемах с пользовательским меню."
  },
  "pt": {
    "right": "Clique direito no ícone de notificação",
    "click": "Clique simples",
    "clickHint": "Por padrão, abre a janela principal.",
    "double": "Clique duplo",
    "doubleHint": "Sem ação por padrão.",
    "wait": "Ao configurar o clique duplo, o clique simples aguarda brevemente.",
    "names": {
      "v1": "Lista compacta",
      "v2": "Cartão de estado e lista",
      "v3": "Painel rápido",
      "panel": "Abrir janela principal",
      "none": "Sem ação"
    },
    "descs": {
      "v1": "Ações frequentes primeiro",
      "v2": "Estado do anfitrião acima da lista",
      "v3": "Blocos e controlos ajustáveis"
    },
    "layout": "Painel rápido",
    "tilesHint": "Escolha os blocos e a sua ordem.",
    "sliders": "Controlos deslizantes",
    "slidersHint": "Os três menus usam esta ordem. Solte para aplicar o valor.",
    "density": "Densidade do menu",
    "densityHint": "O modo tátil aumenta os controlos e permite deslizar ou manter premido.",
    "densities": {
      "auto": "Automática",
      "standard": "Normal",
      "touch": "Tátil"
    },
    "densityDescs": {
      "auto": "Para dedo, caneta ou modo tablet",
      "standard": "Para rato e teclado",
      "touch": "Usar sempre o tamanho tátil"
    },
    "native": "Usar sempre o menu do sistema",
    "nativeHint": "Ative se o menu personalizado apresentar problemas."
  },
  "bg": {
    "right": "Десен бутон върху иконата в областта за уведомяване",
    "click": "Едно щракване",
    "clickHint": "По подразбиране отваря главния прозорец.",
    "double": "Двойно щракване",
    "doubleHint": "По подразбиране няма действие.",
    "wait": "При зададено двойно щракване единичното се изпълнява с кратко забавяне.",
    "names": {
      "v1": "Компактен списък",
      "v2": "Карта на състоянието и списък",
      "v3": "Бърз панел",
      "panel": "Отваряне на главния прозорец",
      "none": "Без действие"
    },
    "descs": {
      "v1": "Честите действия са в началото",
      "v2": "Състоянието на хоста е над списъка",
      "v3": "Плочки и плъзгачи по избор"
    },
    "layout": "Бърз панел",
    "tilesHint": "Изберете и подредете плочките.",
    "sliders": "Плъзгачи",
    "slidersHint": "Редът е общ за трите менюта. Стойността се прилага при отпускане.",
    "density": "Плътност на менюто",
    "densityHint": "Сензорният режим увеличава контролите и поддържа плъзгане и задържане.",
    "densities": {
      "auto": "Автоматична",
      "standard": "Стандартна",
      "touch": "Сензорна"
    },
    "densityDescs": {
      "auto": "За пръст, писалка или режим на таблет",
      "standard": "За мишка и клавиатура",
      "touch": "Винаги големи контроли"
    },
    "native": "Винаги използвай системното меню",
    "nativeHint": "Включете при проблеми с персонализираното меню."
  },
  "cs": {
    "right": "Pravé tlačítko na ikoně v oznamovací oblasti",
    "click": "Jedno kliknutí",
    "clickHint": "Ve výchozím nastavení otevře hlavní okno.",
    "double": "Dvojité kliknutí",
    "doubleHint": "Ve výchozím nastavení bez akce.",
    "wait": "Při nastaveném dvojkliku se jedno kliknutí krátce pozdrží.",
    "names": {
      "v1": "Kompaktní seznam",
      "v2": "Stavová karta a seznam",
      "v3": "Rychlý panel",
      "panel": "Otevřít hlavní okno",
      "none": "Bez akce"
    },
    "descs": {
      "v1": "Časté akce na začátku",
      "v2": "Stav hostitele nad seznamem",
      "v3": "Volitelné dlaždice a posuvníky"
    },
    "layout": "Rychlý panel",
    "tilesHint": "Vyberte a seřaďte dlaždice.",
    "sliders": "Posuvníky",
    "slidersHint": "Pořadí platí pro všechna tři menu. Hodnota se použije při uvolnění.",
    "density": "Hustota nabídky",
    "densityHint": "Dotykový režim zvětší ovládací prvky a podporuje přejetí a dlouhý stisk.",
    "densities": {
      "auto": "Automatická",
      "standard": "Standardní",
      "touch": "Dotyková"
    },
    "densityDescs": {
      "auto": "Pro prst, pero nebo režim tabletu",
      "standard": "Pro myš a klávesnici",
      "touch": "Vždy dotyková velikost"
    },
    "native": "Vždy používat systémovou nabídku",
    "nativeHint": "Zapněte při potížích s vlastní nabídkou."
  },
  "pl": {
    "right": "Kliknięcie ikony w zasobniku prawym przyciskiem",
    "click": "Pojedyncze kliknięcie",
    "clickHint": "Domyślnie otwiera główne okno.",
    "double": "Podwójne kliknięcie",
    "doubleHint": "Domyślnie bez działania.",
    "wait": "Po przypisaniu podwójnego kliknięcia pojedyncze działa z krótkim opóźnieniem.",
    "names": {
      "v1": "Lista kompaktowa",
      "v2": "Karta stanu i lista",
      "v3": "Panel szybkiego dostępu",
      "panel": "Otwórz główne okno",
      "none": "Brak działania"
    },
    "descs": {
      "v1": "Częste działania na początku",
      "v2": "Stan hosta nad listą",
      "v3": "Konfigurowalne kafelki i suwaki"
    },
    "layout": "Panel szybkiego dostępu",
    "tilesHint": "Wybierz kafelki i ich kolejność.",
    "sliders": "Suwaki",
    "slidersHint": "Kolejność dotyczy trzech menu. Puść suwak, aby zastosować wartość.",
    "density": "Gęstość menu",
    "densityHint": "Tryb dotykowy powiększa elementy i obsługuje przesuwanie oraz przytrzymanie.",
    "densities": {
      "auto": "Automatyczna",
      "standard": "Standardowa",
      "touch": "Dotykowa"
    },
    "densityDescs": {
      "auto": "Dla palca, pióra lub trybu tabletu",
      "standard": "Dla myszy i klawiatury",
      "touch": "Zawsze rozmiar dotykowy"
    },
    "native": "Zawsze używaj menu systemowego",
    "nativeHint": "Włącz w razie problemów z menu niestandardowym."
  },
  "sv": {
    "right": "Högerklick på ikonen i meddelandefältet",
    "click": "Enkelklick",
    "clickHint": "Öppnar huvudfönstret som standard.",
    "double": "Dubbelklick",
    "doubleHint": "Ingen åtgärd som standard.",
    "wait": "När dubbelklick har en åtgärd fördröjs enkelklick en kort stund.",
    "names": {
      "v1": "Kompakt lista",
      "v2": "Statuskort och lista",
      "v3": "Snabbpanel",
      "panel": "Öppna huvudfönstret",
      "none": "Ingen åtgärd"
    },
    "descs": {
      "v1": "Vanliga åtgärder först",
      "v2": "Värdens status ovanför listan",
      "v3": "Anpassningsbara panelrutor och reglage"
    },
    "layout": "Snabbpanel",
    "tilesHint": "Välj och ordna panelrutorna.",
    "sliders": "Reglage",
    "slidersHint": "Ordningen gäller alla tre menyerna. Värdet tillämpas när du släpper.",
    "density": "Menytäthet",
    "densityHint": "Pekläget förstorar kontrollerna och stöder svep och långa tryck.",
    "densities": {
      "auto": "Automatisk",
      "standard": "Standard",
      "touch": "Pekläge"
    },
    "densityDescs": {
      "auto": "För finger, penna eller surfplatteläge",
      "standard": "För mus och tangentbord",
      "touch": "Använd alltid pekstorlek"
    },
    "native": "Använd alltid systemmenyn",
    "nativeHint": "Aktivera om den anpassade menyn krånglar."
  },
  "tr": {
    "right": "Tepsi simgesine sağ tıklama",
    "click": "Tek tıklama",
    "clickHint": "Varsayılan olarak ana pencereyi açar.",
    "double": "Çift tıklama",
    "doubleHint": "Varsayılan olarak işlem yapmaz.",
    "wait": "Çift tıklama eylemi ayarlandığında tek tıklama kısa süre bekler.",
    "names": {
      "v1": "Kompakt liste",
      "v2": "Durum kartı ve liste",
      "v3": "Hızlı panel",
      "panel": "Ana pencereyi aç",
      "none": "İşlem yapma"
    },
    "descs": {
      "v1": "Sık kullanılan işlemler üstte",
      "v2": "Listenin üstünde ana makine durumu",
      "v3": "Özelleştirilebilir kutucuklar ve kaydırıcılar"
    },
    "layout": "Hızlı panel",
    "tilesHint": "Kutucukları seçin ve sıralayın.",
    "sliders": "Kaydırıcılar",
    "slidersHint": "Sıralama üç menü için de geçerlidir. Değer bırakıldığında uygulanır.",
    "density": "Menü yoğunluğu",
    "densityHint": "Dokunmatik mod denetimleri büyütür, kaydırmayı ve uzun basmayı destekler.",
    "densities": {
      "auto": "Otomatik",
      "standard": "Standart",
      "touch": "Dokunmatik"
    },
    "densityDescs": {
      "auto": "Parmak, kalem veya tablet modu için",
      "standard": "Fare ve klavye için",
      "touch": "Her zaman dokunmatik boyut"
    },
    "native": "Her zaman sistem menüsünü kullan",
    "nativeHint": "Özel menü sorun çıkarıyorsa açın."
  },
  "uk": {
    "right": "Клацання правою кнопкою на піктограмі в треї",
    "click": "Одинарне клацання",
    "clickHint": "Типово відкриває головне вікно.",
    "double": "Подвійне клацання",
    "doubleHint": "Типово без дії.",
    "wait": "Якщо призначено подвійне клацання, одинарне виконується з короткою затримкою.",
    "names": {
      "v1": "Стислий список",
      "v2": "Картка стану та список",
      "v3": "Швидка панель",
      "panel": "Відкрити головне вікно",
      "none": "Без дії"
    },
    "descs": {
      "v1": "Часті дії на початку",
      "v2": "Стан хоста над списком",
      "v3": "Настроювані плитки й повзунки"
    },
    "layout": "Швидка панель",
    "tilesHint": "Виберіть і впорядкуйте плитки.",
    "sliders": "Повзунки",
    "slidersHint": "Порядок спільний для трьох меню. Значення застосовується після відпускання.",
    "density": "Щільність меню",
    "densityHint": "Сенсорний режим збільшує елементи й підтримує гортання та довге натискання.",
    "densities": {
      "auto": "Автоматична",
      "standard": "Стандартна",
      "touch": "Сенсорна"
    },
    "densityDescs": {
      "auto": "Для пальця, пера або режиму планшета",
      "standard": "Для миші й клавіатури",
      "touch": "Завжди сенсорний розмір"
    },
    "native": "Завжди використовувати системне меню",
    "nativeHint": "Увімкніть у разі проблем із власним меню."
  },
  "pt_BR": {
    "right": "Clique direito no ícone de notificação",
    "click": "Clique único",
    "clickHint": "Por padrão, abre a janela principal.",
    "double": "Clique duplo",
    "doubleHint": "Sem ação por padrão.",
    "wait": "Ao configurar o clique duplo, o clique simples aguarda brevemente.",
    "names": {
      "v1": "Lista compacta",
      "v2": "Cartão de estado e lista",
      "v3": "Painel rápido",
      "panel": "Abrir janela principal",
      "none": "Sem ação"
    },
    "descs": {
      "v1": "Ações frequentes primeiro",
      "v2": "Estado do host acima da lista",
      "v3": "Blocos e controles ajustáveis"
    },
    "layout": "Painel rápido",
    "tilesHint": "Escolha os blocos e a sua ordem.",
    "sliders": "Controles deslizantes",
    "slidersHint": "Os três menus usam esta ordem. Solte para aplicar o valor.",
    "density": "Densidade do menu",
    "densityHint": "O modo de toque amplia os controles e permite deslizar ou manter pressionado.",
    "densities": {
      "auto": "Automática",
      "standard": "Normal",
      "touch": "Tátil"
    },
    "densityDescs": {
      "auto": "Para dedo, caneta ou modo tablet",
      "standard": "Para mouse e teclado",
      "touch": "Usar sempre o tamanho tátil"
    },
    "native": "Usar sempre o menu do sistema",
    "nativeHint": "Ative se o menu personalizado apresentar problemas."
  }
}

export function traySettingsTexts(locale) {
  return T[canonicalLocale(locale)] || T.en
}
