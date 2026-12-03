window.ATLAS_DETAILS = {
  "IP": {
    "name": "Internet Protocol",
    "meta": "Сетевой уровень; IPv4 — адреса 32 бита",
    "how": "Хост определяет следующий переход по таблице маршрутов; маршрутизаторы уменьшают TTL и пересылают пакет. Доставка и порядок не гарантируются.",
    "example": "При открытии сайта IP переносит сегменты TCP между сетями.",
    "terms": {
      "TTL": "предел числа переходов",
      "Prefix": "диапазон адресов"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc791.html",
    "sourceLabel": "RFC 791"
  },
  "IPv6": {
    "name": "Internet Protocol version 6",
    "meta": "Сетевой уровень; адреса 128 бит",
    "how": "Маршрутизаторы используют префиксы и уменьшают Hop Limit. Фрагментацию выполняет источник, а обнаружение соседей использует ICMPv6.",
    "example": "Устройство получает глобальный IPv6-адрес и обращается к серверу без обязательного NAT.",
    "terms": {
      "Hop Limit": "предел переходов",
      "SLAAC": "автоматическая конфигурация адреса"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc8200.html",
    "sourceLabel": "RFC 8200"
  },
  "Ethernet": {
    "name": "IEEE 802.3",
    "meta": "Канальный уровень",
    "how": "Коммутатор изучает MAC-адрес источника и выбирает выходной порт по таблице. FCS позволяет обнаруживать повреждение кадра.",
    "example": "Компьютер передаёт кадр домашнему маршрутизатору по кабелю.",
    "terms": {
      "MAC": "канальный адрес",
      "FCS": "контрольная последовательность кадра"
    },
    "source": "https://www.ieee802.org/3/",
    "sourceLabel": "Документация / спецификация"
  },
  "Wi-Fi": {
    "name": "IEEE 802.11",
    "meta": "Физический и канальный уровни",
    "how": "Станция обнаруживает сеть, ассоциируется с точкой доступа и конкурирует за радиоканал с помощью CSMA/CA. Помехи и расстояние влияют на скорость.",
    "example": "Ноутбук подключается к домашней точке доступа.",
    "terms": {
      "SSID": "имя беспроводной сети",
      "CSMA/CA": "предотвращение коллизий при доступе к среде"
    },
    "source": "https://www.ieee802.org/11/",
    "sourceLabel": "Документация / спецификация"
  },
  "ICMP": {
    "name": "Internet Control Message Protocol",
    "meta": "Сетевой уровень; без портов",
    "how": "Сообщения сообщают об ошибках доставки или проверяют достижимость. Echo Request и Echo Reply используются ping; отсутствие ответа не доказывает недоступность.",
    "example": "Диагностика маршрута и обнаружение слишком большого пакета.",
    "terms": {
      "Echo": "проверка достижимости",
      "Destination Unreachable": "сообщение о недостижимости"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc792.html",
    "sourceLabel": "RFC 792"
  },
  "BGP": {
    "name": "Border Gateway Protocol",
    "meta": "TCP 179; междоменная маршрутизация",
    "how": "Соседи обмениваются префиксами и атрибутами пути. Политики определяют предпочтительный маршрут, а не обязательно кратчайший физический путь.",
    "example": "Провайдер сообщает другим автономным системам о доступных сетях.",
    "terms": {
      "AS": "автономная система",
      "AS_PATH": "последовательность автономных систем"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc4271.html",
    "sourceLabel": "RFC 4271"
  },
  "TCP": {
    "name": "Transmission Control Protocol",
    "meta": "Транспортный уровень; поток байтов",
    "how": "SYN, SYN-ACK и ACK устанавливают соединение. Номера последовательности и подтверждения обеспечивают упорядочивание и повторную передачу; окна и контроль перегрузки регулируют поток.",
    "example": "Загрузка файла без пропусков байтов.",
    "terms": {
      "Handshake": "согласование соединения",
      "ACK": "подтверждение",
      "Retransmission": "повторная передача",
      "Flow Control": "управление потоком",
      "Congestion Control": "управление перегрузкой"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "sourceLabel": "RFC 9293"
  },
  "UDP": {
    "name": "User Datagram Protocol",
    "meta": "Транспортный уровень; датаграммы",
    "how": "Заголовок содержит порты, длину и контрольную сумму. UDP не подтверждает доставку и не восстанавливает потери; приложение может реализовать собственные механизмы.",
    "example": "Голосовой звонок предпочитает своевременные данные запоздалым.",
    "terms": {
      "Datagram": "независимое сообщение",
      "Checksum": "контрольная сумма"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc768.html",
    "sourceLabel": "RFC 768"
  },
  "QUIC": {
    "name": "QUIC (название протокола)",
    "meta": "Поверх UDP; встроенный TLS 1.3",
    "how": "Согласует ключи и параметры транспорта, передаёт данные в независимых потоках и восстанавливает потери. Потеря в одном потоке не блокирует доставку другого на уровне потоков.",
    "example": "HTTP/3 загружает несколько ресурсов параллельно.",
    "terms": {
      "Stream": "логический поток",
      "Connection ID": "идентификатор соединения"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc9000.html",
    "sourceLabel": "RFC 9000"
  },
  "HTTP": {
    "name": "Hypertext Transfer Protocol",
    "meta": "Прикладной уровень; обычно 80 без TLS",
    "how": "Запрос содержит метод, целевой ресурс и заголовки; ответ — код состояния, заголовки и возможное тело. HTTP/1.1 и HTTP/2 обычно используют TCP, HTTP/3 — QUIC.",
    "example": "GET получает страницу, POST отправляет данные формы.",
    "terms": {
      "Method": "операция запроса",
      "Status Code": "код результата",
      "Header": "служебные поля"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "sourceLabel": "RFC 9110"
  },
  "HTTPS": {
    "name": "HTTP Secure",
    "meta": "HTTP с TLS; обычно 443",
    "how": "Клиент проверяет имя и доверие сертификата, согласует ключи и передаёт HTTP по защищённому каналу. Шифрование не гарантирует добросовестность сайта.",
    "example": "Защита пароля при входе на сайт.",
    "terms": {
      "Certificate": "удостоверение публичного ключа",
      "HTTPS": "защищённый HTTP"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "sourceLabel": "RFC 9110"
  },
  "WebSocket": {
    "name": "WebSocket Protocol",
    "meta": "Прикладной уровень; обычно 80/443",
    "how": "После HTTP-согласования стороны обмениваются кадрами в обе стороны без отдельного HTTP-запроса на каждое сообщение.",
    "example": "Чат получает новые сообщения сразу после отправки.",
    "terms": {
      "Frame": "кадр",
      "Full Duplex": "одновременный обмен в обе стороны"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc6455.html",
    "sourceLabel": "RFC 6455"
  },
  "WebRTC": {
    "name": "Web Real-Time Communication",
    "meta": "Набор технологий реального времени",
    "how": "Приложение обменивается SDP через отдельную сигнализацию; ICE проверяет пути, STUN помогает обнаружить адрес, TURN ретранслирует при необходимости. Медиа защищается SRTP.",
    "example": "Видеозвонок в браузере.",
    "terms": {
      "ICE": "выбор пути",
      "STUN": "обнаружение сетевого отображения",
      "TURN": "ретрансляция",
      "SDP": "описание сеанса",
      "SRTP": "защищённый RTP"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc8825.html",
    "sourceLabel": "RFC 8825"
  },
  "TLS": {
    "name": "Transport Layer Security",
    "meta": "Защита прикладного обмена",
    "how": "Handshake согласует параметры и ключи, проверяет подлинность сервера; затем записи защищаются аутентифицированным шифрованием. TLS не скрывает все сетевые метаданные.",
    "example": "Защита HTTP и почтовых соединений.",
    "terms": {
      "AEAD": "шифрование с аутентификацией",
      "Cipher Suite": "набор криптографических алгоритмов"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc8446.html",
    "sourceLabel": "RFC 8446"
  },
  "SSH": {
    "name": "Secure Shell",
    "meta": "TCP 22",
    "how": "Стороны согласуют ключи, клиент проверяет ключ хоста, затем проходит пользовательскую аутентификацию. Внутри соединения открываются каналы.",
    "example": "Удалённое управление Linux-сервером.",
    "terms": {
      "Host Key": "ключ сервера",
      "Public Key": "открытый ключ"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc4251.html",
    "sourceLabel": "RFC 4251"
  },
  "WireGuard": {
    "name": "WireGuard",
    "meta": "VPN поверх UDP; порт настраивается",
    "how": "Узлы связывают публичные ключи с разрешёнными IP-префиксами, согласуют сеансовые ключи и инкапсулируют IP-пакеты.",
    "example": "Доступ к внутренней сети через VPN.",
    "terms": {
      "Tunnel": "туннель",
      "AllowedIPs": "разрешённые префиксы узла"
    },
    "source": "https://www.wireguard.com/protocol/",
    "sourceLabel": "Документация / спецификация"
  },
  "IPsec": {
    "name": "Internet Protocol Security",
    "meta": "Сетевой уровень; ESP/AH; IKE обычно UDP 500/4500",
    "how": "Политики выбирают защищаемый трафик; IKE может согласовать ассоциации безопасности. ESP обеспечивает конфиденциальность и/или целостность в зависимости от конфигурации.",
    "example": "Соединение двух офисных сетей.",
    "terms": {
      "SA": "ассоциация безопасности",
      "ESP": "защищённая полезная нагрузка",
      "IKE": "обмен ключами"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc4301.html",
    "sourceLabel": "RFC 4301"
  },
  "WPA3": {
    "name": "Wi-Fi Protected Access 3",
    "meta": "Защита беспроводной сети",
    "how": "В персональном режиме SAE согласует ключи с использованием пароля и снижает риск пассивного офлайн-перебора; защищённые управляющие кадры обязательны.",
    "example": "Подключение к современной домашней сети.",
    "terms": {
      "SAE": "одновременная аутентификация равных",
      "PMF": "защита управляющих кадров"
    },
    "source": "https://www.wi-fi.org/discover-wi-fi/security",
    "sourceLabel": "Документация / спецификация"
  },
  "DNSSEC": {
    "name": "DNS Security Extensions",
    "meta": "Расширения DNS",
    "how": "Подписи RRSIG проверяются ключами DNSKEY; записи DS связывают зоны в цепочку доверия. DNSSEC не шифрует запросы.",
    "example": "Проверка подлинности ответа о домене.",
    "terms": {
      "RRSIG": "подпись набора записей",
      "DNSKEY": "ключ зоны",
      "DS": "ссылка на ключ дочерней зоны"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc4033.html",
    "sourceLabel": "RFC 4033"
  },
  "DNS": {
    "name": "Domain Name System",
    "meta": "UDP/TCP 53",
    "how": "Рекурсивный резолвер ищет ответ в кеше или обращается к корневым, TLD и авторитетным серверам. TTL определяет срок кеширования.",
    "example": "Преобразование имени сайта в IP-адрес.",
    "terms": {
      "Resolver": "резолвер",
      "A": "IPv4-запись",
      "AAAA": "IPv6-запись",
      "MX": "почтовый сервер",
      "CNAME": "псевдоним"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc1034.html",
    "sourceLabel": "RFC 1034"
  },
  "DoH": {
    "name": "DNS over HTTPS",
    "meta": "HTTPS, обычно 443",
    "how": "DNS-сообщение передаётся HTTP-запросом к резолверу через TLS. Резолвер видит запрос, а DNSSEC остаётся отдельным механизмом проверки.",
    "example": "Браузер защищает DNS-запросы от наблюдения на локальном участке.",
    "terms": {
      "DoH": "DNS через HTTPS",
      "Recursive Resolver": "рекурсивный резолвер"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc8484.html",
    "sourceLabel": "RFC 8484"
  },
  "DHCP": {
    "name": "Dynamic Host Configuration Protocol",
    "meta": "DHCPv4 UDP 67/68",
    "how": "Discover, Offer, Request и ACK позволяют получить аренду адреса и параметры сети. Аренда периодически продлевается.",
    "example": "Телефон получает адрес и шлюз при подключении к сети.",
    "terms": {
      "Lease": "аренда адреса",
      "Default Gateway": "шлюз по умолчанию",
      "DORA": "четыре этапа DHCPv4"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc2131.html",
    "sourceLabel": "RFC 2131"
  },
  "NTP": {
    "name": "Network Time Protocol",
    "meta": "UDP 123",
    "how": "Четыре временные метки позволяют оценить задержку и смещение часов; алгоритмы фильтруют измерения и корректируют время.",
    "example": "Согласование времени журналов нескольких серверов.",
    "terms": {
      "Stratum": "уровень удалённости от эталона",
      "Offset": "смещение часов"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc5905.html",
    "sourceLabel": "RFC 5905"
  },
  "SMTP": {
    "name": "Simple Mail Transfer Protocol",
    "meta": "TCP 25; отправка 587 или 465 с TLS",
    "how": "Сервер принимает команды EHLO, MAIL FROM, RCPT TO и DATA; для межсерверной доставки используется DNS MX. TLS зависит от режима и политики.",
    "example": "Отправка письма адресату другого домена.",
    "terms": {
      "Envelope": "транспортный конверт",
      "STARTTLS": "переход к TLS"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc5321.html",
    "sourceLabel": "RFC 5321"
  },
  "IMAP": {
    "name": "Internet Message Access Protocol",
    "meta": "TCP 143/993 с TLS",
    "how": "Клиент выбирает папку, получает заголовки или тела сообщений и синхронизирует флаги. Письма обычно остаются на сервере.",
    "example": "Прочитанное письмо отмечается на всех устройствах.",
    "terms": {
      "Mailbox": "почтовая папка",
      "UID": "идентификатор сообщения",
      "Flag": "признак состояния"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc9051.html",
    "sourceLabel": "RFC 9051"
  },
  "POP3": {
    "name": "Post Office Protocol version 3",
    "meta": "TCP 110/995 с TLS",
    "how": "После аутентификации клиент перечисляет и получает сообщения, при необходимости помечает их для удаления. Синхронизация папок ограничена.",
    "example": "Локальная загрузка почты одним клиентом.",
    "terms": {
      "RETR": "получение сообщения",
      "DELE": "отметка удаления"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc1939.html",
    "sourceLabel": "RFC 1939"
  },
  "FTP": {
    "name": "File Transfer Protocol",
    "meta": "TCP 21; отдельный канал данных",
    "how": "Управляющий канал передаёт команды; активный или пассивный режим определяет установление канала данных. Обычный FTP не шифрует пароль.",
    "example": "Обмен файлами со старым сервером.",
    "terms": {
      "Passive Mode": "клиент открывает канал данных",
      "FTPS": "FTP с TLS"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc959.html",
    "sourceLabel": "RFC 959"
  },
  "SMB": {
    "name": "Server Message Block",
    "meta": "TCP 445",
    "how": "Клиент согласует диалект, аутентифицируется, подключается к общей папке и выполняет операции чтения и записи. Современные версии поддерживают подпись и шифрование.",
    "example": "Общая папка отдела в локальной сети.",
    "terms": {
      "Share": "общий ресурс",
      "Dialect": "версия протокола"
    },
    "source": "https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-smb2/",
    "sourceLabel": "Документация / спецификация"
  },
  "SFTP": {
    "name": "SSH File Transfer Protocol",
    "meta": "Подсистема SSH; обычно TCP 22",
    "how": "После аутентификации SSH клиент открывает подсистему SFTP и отправляет запросы файловых операций. Это не FTP поверх TLS.",
    "example": "Загрузка резервной копии на сервер.",
    "terms": {
      "Subsystem": "подсистема SSH",
      "File Handle": "идентификатор открытого файла"
    },
    "source": "https://datatracker.ietf.org/doc/draft-ietf-secsh-filexfer/",
    "sourceLabel": "Документация / спецификация"
  },
  "SIP": {
    "name": "Session Initiation Protocol",
    "meta": "Обычно 5060; TLS 5061",
    "how": "INVITE инициирует сеанс, ответы и ACK подтверждают согласование; BYE завершает его. Медиа обычно передаётся отдельно через RTP.",
    "example": "Установление телефонного вызова по IP.",
    "terms": {
      "INVITE": "приглашение к сеансу",
      "RTP": "транспорт медиа"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc3261.html",
    "sourceLabel": "RFC 3261"
  },
  "RTSP": {
    "name": "Real Time Streaming Protocol",
    "meta": "Обычно TCP 554",
    "how": "SETUP согласует транспорт, PLAY запускает, PAUSE приостанавливает поток. Медиа может передаваться отдельно через RTP.",
    "example": "Просмотр потока IP-камеры.",
    "terms": {
      "SETUP": "настройка транспорта",
      "PLAY": "запуск воспроизведения"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc7826.html",
    "sourceLabel": "RFC 7826"
  },
  "RTMP": {
    "name": "Real-Time Messaging Protocol",
    "meta": "Обычно TCP 1935",
    "how": "После handshake сообщения разбиваются на части и мультиплексируются в соединении; сервер принимает аудио, видео и управляющие сообщения.",
    "example": "Отправка прямой трансляции из OBS на сервер.",
    "terms": {
      "Chunk": "часть сообщения",
      "Ingest": "приём исходного потока"
    },
    "source": "https://rtmp.veriskope.com/docs/spec/",
    "sourceLabel": "Документация / спецификация"
  },
  "IGMP": {
    "name": "Internet Group Management Protocol",
    "meta": "IPv4; без портов",
    "how": "Хосты сообщают о членстве в multicast-группах, маршрутизаторы опрашивают участников. Для IPv6 аналогичную роль выполняет MLD.",
    "example": "Получение канала IPTV в локальной сети.",
    "terms": {
      "Multicast": "групповая доставка",
      "Membership Report": "отчёт о членстве"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc3376.html",
    "sourceLabel": "RFC 3376"
  },
  "HTTP Proxy": {
    "name": "HTTP forward proxy",
    "meta": "Прикладной посредник; порт настраивается",
    "how": "Клиент передаёт HTTP-запрос посреднику; для HTTPS метод CONNECT может создать туннель. Прокси не обязательно расшифровывает TLS.",
    "example": "Корпоративный контроль доступа к вебу.",
    "terms": {
      "CONNECT": "создание туннеля",
      "Forward Proxy": "посредник на стороне клиента"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "sourceLabel": "RFC 9110"
  },
  "SOCKS5": {
    "name": "SOCKS Protocol Version 5",
    "meta": "Обычно TCP 1080",
    "how": "Клиент согласует метод аутентификации, отправляет CONNECT, BIND или UDP ASSOCIATE; сервер организует обмен. Сам SOCKS5 не обеспечивает шифрование.",
    "example": "Приложение направляет соединение через посредника.",
    "terms": {
      "UDP ASSOCIATE": "ассоциация UDP",
      "BIND": "ожидание входящего соединения"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc1928.html",
    "sourceLabel": "RFC 1928"
  },
  "Reverse Proxy": {
    "name": "Reverse proxy",
    "meta": "Архитектурная роль, не отдельный протокол",
    "how": "Посредник принимает запрос от имени сервиса, выбирает backend и передаёт ответ. Может завершать TLS, кешировать и распределять нагрузку.",
    "example": "Единый адрес для нескольких веб-серверов.",
    "terms": {
      "Backend": "внутренний сервер",
      "Load Balancing": "распределение нагрузки"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "sourceLabel": "RFC 9110"
  },
  "PPPoE": {
    "name": "Point-to-Point Protocol over Ethernet",
    "meta": "Канальный уровень",
    "how": "На этапе Discovery клиент находит концентратор; затем PPP-сеанс согласует параметры и при необходимости аутентификацию. Накладные расходы уменьшают доступный MTU.",
    "example": "Подключение домашнего роутера к провайдеру.",
    "terms": {
      "Discovery": "обнаружение концентратора",
      "MTU": "максимальная единица передачи"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc2516.html",
    "sourceLabel": "RFC 2516"
  },
  "Captive Portal": {
    "name": "Captive portal",
    "meta": "Механизм контроля доступа, не отдельный протокол",
    "how": "Сеть ограничивает доступ до выполнения условий; современные механизмы могут объявлять API портала через DHCP или Router Advertisement. Перехват HTTPS вызывает ошибки сертификата.",
    "example": "Принятие условий гостевой сети аэропорта.",
    "terms": {
      "Captive Portal": "портал доступа",
      "CAPPORT": "архитектура обнаружения портала"
    },
    "source": "https://www.rfc-editor.org/rfc/rfc8952.html",
    "sourceLabel": "RFC 8952"
  },
  "Modbus": {
    "name": "Modbus",
    "meta": "Прикладной промышленный протокол; TCP 502 или последовательная линия",
    "how": "Клиент отправляет код функции и адрес данных; сервер возвращает значения или исключение. Классический Modbus не имеет встроенной аутентификации и шифрования.",
    "example": "Считывание температуры из регистра контроллера.",
    "terms": {
      "Register": "регистр данных",
      "Function Code": "код операции",
      "Coil": "однобитовый объект"
    },
    "source": "https://www.modbus.org/specs.php",
    "sourceLabel": "Документация / спецификация"
  }
};
