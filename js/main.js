/* =========================================================
   NEXO DOMÓTICA — INTERACTIVE LANDING & MULTILINGUAL ENGINE
   ========================================================= */

const i18nData = {
    es: {
        nav_features: "Funciones",
        nav_app: "La App",
        nav_manual: "Manual de Usuario",
        nav_benefits: "Beneficios",
        nav_download: "Descargar App",
        hero_badge: "ECOSISTEMA DOMÓTICO DE NUEVA GENERACIÓN",
        hero_title_1: "Tu hogar y tus espacios bajo",
        hero_title_2: "control absoluto.",
        hero_subtitle: "Gestiona iluminación, enchufes inteligentes, térmicos DIN Rail, cisterna y seguridad desde una sola aplicación ultrarrápida y minimalista.",
        hero_btn_android: "Descargar para Android",
        hero_btn_demo: "Explorar Interfaz",
        stat_latency: "Respuesta MQTT",
        stat_pairing: "Enlace Instantáneo",
        stat_standard: "Estándar Europeo",
        feat_tag: "FUNCIONALIDADES CLAVE",
        feat_title: "Todo el control de tu hogar en tu bolsillo",
        feat_sub: "Diseñada para viviendas particulares, oficinas, locales o espacios que exigen estabilidad, ahorro energético y simplicidad.",
        f1_title: "Radar NEXO & Enlace BLE",
        f1_desc: "Detecta automáticamente módulos cercanos por Bluetooth de bajo consumo y configúralos a tu red Wi-Fi en segundos sin configuraciones complejas.",
        f2_title: "Telemetría, Térmicos y Cisterna",
        f2_desc: "Supervisa en vivo el consumo en kilovatios (kW), voltaje (V) y amperaje (A) de cargas generales, además del nivel y bomba de cisterna.",
        f3_title: "Temporizadores Inteligentes",
        f3_desc: "Programa encendidos y apagados automáticos por días de la semana y franjas horarias exactas para luces, bombas o climatización.",
        f4_title: "Seguridad Nexo y Accesos",
        f4_desc: "Gestiona cerraduras inteligentes (próximamente), claves maestras y botón de apagado general de emergencia en un solo toque.",
        f5_title: "Interfaz Multilingüe",
        f5_desc: "Cambia instantáneamente entre Español, Inglés, Alemán y Francés desde la aplicación.",
        f6_title: "Asistente NexoBot & Soporte",
        f6_desc: "Diagnóstico integrado en la app con asistente inteligente y canal directo con soporte técnico especializado ante cualquier consulta.",
        app_tag: "CAPTURAS E INTERFAZ REAL",
        app_title: "Explora cada pantalla de NEXO",
        app_sub: "Haz clic en cada módulo para ver cómo funciona la experiencia real dentro de la aplicación móvil.",
        tab_panel: "Panel Principal y Radar",
        tab_energy: "Sistemas y Térmicos",
        tab_wifi: "Inicio y Dispositivos",
        tab_timer: "Soporte y Estado",
        man_tag: "GUÍA PASO A PASO",
        man_title: "Manual de Usuario Rápido",
        man_sub: "Aprende a configurar tu cuenta, enlazar tus dispositivos NEXO y automatizar tu hogar en menos de 3 minutos.",
        m1_title: "Crea tu Perfil e ID de Vivienda",
        m1_desc: "Abre la app NEXO, ingresa en Configuración (⚙️) o Registro y crea tu cuenta con Email o Google asignando un ID de Vivienda único. Todos tus equipos quedarán sincronizados en la nube.",
        m2_title: "Enlaza tu Módulo por Bluetooth",
        m2_desc: "Activa el Bluetooth y la ubicación en tu teléfono. Entra a Mis Dispositivos, pulsa 'Configurar Wi-Fi a Dispositivo Nuevo', toca ESCANEAR, elige tu red Wi-Fi e ingresa la contraseña.",
        m3_title: "Asigna Categoría y Personaliza",
        m3_desc: "En cuanto el módulo se conecte, aparecerá en el Radar NEXO. Pulsa + Luz, + Enchufe o + Térmico y usa el ícono ✏️ para nombrarlo.",
        m4_title: "Programa Horarios y Monitorea",
        m4_desc: "Toca el reloj ⏱️ en cualquier dispositivo para fijar encendido y apagado automático por día. En Sistemas podrás revisar Cisterna, Térmicos y el estado general en tiempo real.",
        faq_title: "Preguntas Frecuentes y Soluciones",
        q1: "¿Qué hago si cambio la contraseña del Wi-Fi de casa?",
        a1: "No necesitas desarmar nada. Toca el ícono de señal 📶 junto al nombre del dispositivo dentro de la app, elige la nueva red Wi-Fi y envíala; el módulo se reiniciará y reconectará solo.",
        q2: "¿Puedo controlar el hogar fuera de casa o desde otro país?",
        a2: "Sí. Una vez enlazado a tu red Wi-Fi, el hardware NEXO se comunica mediante protocolo seguro MQTT SSL con la nube, permitiéndote encender, apagar o ver el consumo desde cualquier parte del mundo.",
        q3: "¿Cómo funciona el botón 'APAGAR TODO'?",
        a3: "Al pulsarlo, NEXO apaga al instante todas las luces y enchufes activos guardando en memoria cuáles estaban encendidos. Si vuelves a pulsar 'RESTABLECER', recupera exactamente la escena anterior.",
        q4: "¿Los dispositivos cumplen normativa eléctrica europea?",
        a4: "Sí. Tanto los módulos empotrables compactos como los interruptores térmicos y diferenciales DIN Rail operan a 230V AC 50Hz con carcasa ignífuga UL94 V-0 y estándares CE / RoHS.",
        ben_tag: "¿POR QUÉ ELEGIR NEXO?",
        ben_title: "Beneficios reales para usuarios e instaladores",
        b1_title: "Ahorro Energético Comprobado",
        b1_desc: "Identifica consumos fantasma y evita que los equipos queden encendidos sin uso gracias a la telemetría por circuito.",
        b2_title: "Sin Pasarelas Costosas",
        b2_desc: "Cada módulo NEXO se conecta directamente por Wi-Fi y Bluetooth sin obligarte a comprar concentradores adicionales ni pagar suscripciones mensuales.",
        b3_title: "Instalación Limpia y Modular",
        b3_desc: "Módulos ultracompactos para cajas de mecanismos estándar y riel DIN en cuadros eléctricos sin obras ni cableados invasivos.",
        dl_tag: "DISPONIBLE AHORA",
        dl_title: "Lleva NEXO en tu smartphone",
        dl_sub: "Descarga la aplicación oficial para dispositivos Android y comienza a controlar tu ecosistema inteligente hoy mismo. Versión nativa para iOS en etapa final de lanzamiento.",
        dl_android_sub: "DESCARGA DIRECTA APK / ANDROID",
        dl_ios_sub: "PRÓXIMAMENTE",
        soon_badge: "Pronto",
        dl_note: "Compatible con Android 8.0 o superior · Incluye soporte Bluetooth Low Energy (BLE) y sincronización en la nube.",
        footer_desc: "Soluciones de domótica inteligente, telemetría energética y control de sistemas para hogares y espacios modernos.",
        footer_nav: "Navegación",
        footer_support: "Soporte Técnico",
        footer_faq: "Preguntas Frecuentes",
        screens: {
            panel: {
                badge: "CONTROL CENTRALIZADO",
                title: "Panel de Control & Radar NEXO",
                desc: "Visualiza todas las áreas de tu hogar o espacio en segundos. El Radar NEXO escanea dispositivos cercanos y te permite organizarlos por Iluminación, Enchufes o Sistemas.",
                bullets: [
                    "✔ Encendido y apagado instantáneo con botón APAGAR TODO",
                    "✔ Radar NEXO con escaneo y botón + Nuevo",
                    "✔ Acceso directo a Soporte y Estado"
                ]
            },
            energia: {
                badge: "SISTEMAS Y TELEMETRÍA",
                title: "Cisterna, Térmicos y Cerradura Nexo",
                desc: "Accede a Cisterna (Nivel y Bomba activo), Térmicos (Cargas Generales) y Cerradura (Seguridad Nexo) desde un único módulo central.",
                bullets: [
                    "✔ Control y monitoreo de nivel y bomba de cisterna",
                    "✔ Lectura y gestión de térmicos y cargas generales",
                    "✔ Módulo Cerradura · Seguridad Nexo"
                ]
            },
            wifi: {
                badge: "ACCESO PRINCIPAL",
                title: "Mis Dispositivos, Servicio Técnico y Seguridad",
                desc: "Desde la pantalla de inicio entra en un toque a Mis Dispositivos, Servicio Técnico o Seguridad Nexo, con acceso directo al asistente y configuración.",
                bullets: [
                    "✔ Acceso rápido a Mis Dispositivos",
                    "✔ Canal de Servicio Técnico integrado",
                    "✔ Sección Seguridad Nexo y tema claro/oscuro"
                ]
            },
            timer: {
                badge: "DIAGNÓSTICO Y ESTADO",
                title: "Soporte Técnico y Estado del Sistema",
                desc: "Revisa el estado de tus módulos, consulta el asistente NexoBot o contacta soporte técnico de forma directa.",
                bullets: [
                    "✔ Vista de Estado y diagnóstico en tiempo real",
                    "✔ Soporte técnico y asistente integrado",
                    "✔ Botón de emergencia APAGAR TODO siempre accesible"
                ]
            }
        }
    },
    en: {
        nav_features: "Features",
        nav_app: "The App",
        nav_manual: "User Manual",
        nav_benefits: "Benefits",
        nav_download: "Download App",
        hero_badge: "NEXT-GEN SMART HOME ECOSYSTEM",
        hero_title_1: "Your home and spaces under",
        hero_title_2: "absolute control.",
        hero_subtitle: "Manage lighting, smart outlets, DIN Rail circuit breakers, water cistern, and security from a single ultra-fast, minimalist mobile app.",
        hero_btn_android: "Download for Android",
        hero_btn_demo: "Explore Interface",
        stat_latency: "MQTT Response",
        stat_pairing: "Instant Pairing",
        stat_standard: "European Standard",
        feat_tag: "KEY FEATURES",
        feat_title: "Complete home control right in your pocket",
        feat_sub: "Engineered for homes, offices, and spaces demanding rock-solid stability, energy savings, and simplicity.",
        f1_title: "NEXO Radar & BLE Pairing",
        f1_desc: "Automatically discovers nearby modules via Bluetooth Low Energy and provisions them to your Wi-Fi network in seconds without complex steps.",
        f2_title: "Telemetry, Breakers & Cistern",
        f2_desc: "Monitor live kilowatts (kW), voltage (V), and amperage (A) on general loads, plus cistern level and pump status.",
        f3_title: "Smart Schedules & Timers",
        f3_desc: "Automate on/off schedules by day of the week and exact time slots for lighting, pumps, or climate control.",
        f4_title: "NEXO Security & Access",
        f4_desc: "Manage smart locks (coming soon), master PINs, and a one-tap emergency 'TURN OFF ALL' master switch.",
        f5_title: "Multilingual Interface",
        f5_desc: "Switch seamlessly between Spanish, English, German, and French inside the app.",
        f6_title: "NexoBot Assistant & Support",
        f6_desc: "Built-in smart diagnostics assistant and direct access to specialized technical support whenever you need assistance.",
        app_tag: "REAL INTERFACE PREVIEW",
        app_title: "Explore every NEXO screen",
        app_sub: "Click each module tab to preview the real experience inside the mobile application.",
        tab_panel: "Main Panel & Radar",
        tab_energy: "Systems & Breakers",
        tab_wifi: "Home & Devices",
        tab_timer: "Support & Status",
        man_tag: "STEP-BY-STEP GUIDE",
        man_title: "Quick User Manual",
        man_sub: "Learn how to set up your account, pair your NEXO modules, and automate your home in under 3 minutes.",
        m1_title: "Create Your Profile & Home ID",
        m1_desc: "Open the NEXO app, go to Settings (⚙️) or Sign Up, and register with Email or Google using a unique Home ID. All your devices sync automatically in the cloud.",
        m2_title: "Pair Your Module via Bluetooth",
        m2_desc: "Enable Bluetooth and Location on your phone. Open My Devices, tap 'Configure Wi-Fi on New Device', press SCAN, pick your Wi-Fi network, and enter the password.",
        m3_title: "Assign Category & Customize",
        m3_desc: "Once connected, your module appears on the NEXO Radar. Tap + Light, + Outlet, or + Breaker and use the ✏️ icon to name it.",
        m4_title: "Schedule Timers & Monitor Power",
        m4_desc: "Tap the clock ⏱️ on any device to set daily automated schedules. Under Systems, inspect Cistern, Breakers, and live system status.",
        faq_title: "Frequently Asked Questions",
        q1: "What if I change my home Wi-Fi password?",
        a1: "No rewiring needed. Tap the signal icon 📶 next to the device name inside the app, select the new Wi-Fi network, and send it; the module will reboot and reconnect automatically.",
        q2: "Can I control my home while traveling abroad?",
        a2: "Yes. Once linked to your Wi-Fi, NEXO hardware communicates over encrypted MQTT SSL, letting you switch loads and monitor energy from anywhere in the world.",
        q3: "How does the 'TURN OFF ALL' button work?",
        a3: "Tapping it turns off all active lights and outlets immediately while remembering which ones were on. Tapping 'RESTORE' brings back your exact previous scene.",
        q4: "Do NEXO devices comply with European electrical standards?",
        a4: "Yes. Both compact flush-mount modules and DIN Rail breakers operate at 230V AC 50Hz with UL94 V-0 flame-retardant housings and CE / RoHS standards.",
        ben_tag: "WHY CHOOSE NEXO?",
        ben_title: "Real benefits for users & installers",
        b1_title: "Proven Energy Savings",
        b1_desc: "Spot phantom loads and prevent equipment from running unused thanks to circuit-level telemetry.",
        b2_title: "Zero Expensive Hubs",
        b2_desc: "Every NEXO module connects directly via Wi-Fi and Bluetooth—no extra gateways or mandatory monthly subscriptions required.",
        b3_title: "Clean Modular Installation",
        b3_desc: "Ultra-compact modules fit standard wall boxes and DIN rails cleanly without invasive construction work.",
        dl_tag: "AVAILABLE NOW",
        dl_title: "Get NEXO on your smartphone",
        dl_sub: "Download the official Android application and start controlling your smart ecosystem today. Native iOS App Store release coming soon.",
        dl_android_sub: "DIRECT APK / ANDROID DOWNLOAD",
        dl_ios_sub: "COMING SOON",
        soon_badge: "Soon",
        dl_note: "Compatible with Android 8.0+ · Includes Bluetooth Low Energy (BLE) provisioning and cloud sync.",
        footer_desc: "Smart home automation, energy telemetry, and system control solutions for modern homes and spaces.",
        footer_nav: "Navigation",
        footer_support: "Technical Support",
        footer_faq: "FAQ",
        screens: {
            panel: {
                badge: "CENTRALIZED CONTROL",
                title: "Control Panel & NEXO Radar",
                desc: "View every area of your home or space in seconds. NEXO Radar scans nearby devices and organizes them into Lighting, Outlets, or Systems.",
                bullets: [
                    "✔ Instant switching with TURN OFF ALL button",
                    "✔ NEXO Radar with scan and + New button",
                    "✔ Direct access to Support and Status"
                ]
            },
            energia: {
                badge: "SYSTEMS & TELEMETRY",
                title: "Cistern, Breakers & NEXO Lock",
                desc: "Access Cistern (Level and Pump active), Breakers (General Loads), and Lock (NEXO Security) from a single central view.",
                bullets: [
                    "✔ Cistern level and pump monitoring & control",
                    "✔ Breakers and general loads management",
                    "✔ Lock · NEXO Security module"
                ]
            },
            wifi: {
                badge: "MAIN ENTRY",
                title: "My Devices, Technical Service & Security",
                desc: "From the start screen, jump in one tap to My Devices, Technical Service, or NEXO Security.",
                bullets: [
                    "✔ Quick access to My Devices",
                    "✔ Built-in Technical Service channel",
                    "✔ NEXO Security section and light/dark toggle"
                ]
            },
            timer: {
                badge: "DIAGNOSTICS & STATUS",
                title: "Technical Support & System Status",
                desc: "Check module status, use the NexoBot assistant, or reach technical support directly.",
                bullets: [
                    "✔ Real-time Status and diagnostics view",
                    "✔ Technical support and integrated assistant",
                    "✔ TURN OFF ALL emergency button always accessible"
                ]
            }
        }
    },
    de: {
        nav_features: "Funktionen",
        nav_app: "Die App",
        nav_manual: "Benutzerhandbuch",
        nav_benefits: "Vorteile",
        nav_download: "App Herunterladen",
        hero_badge: "SMART-HOME-ÖKOSYSTEM DER NEUEN GENERATION",
        hero_title_1: "Ihr Zuhause und Ihre Räume unter",
        hero_title_2: "absoluter Kontrolle.",
        hero_subtitle: "Steuern Sie Beleuchtung, intelligente Steckdosen, DIN-Schienen-Schutzschalter, Zisterne und Sicherheit über eine einzige minimalistische App.",
        hero_btn_android: "Für Android herunterladen",
        hero_btn_demo: "Oberfläche entdecken",
        stat_latency: "MQTT-Reaktion",
        stat_pairing: "Sofort-Kopplung",
        stat_standard: "EU-Standard",
        feat_tag: "HAUPTFUNKTIONEN",
        feat_title: "Volle Kontrolle über Ihr Zuhause in der Tasche",
        feat_sub: "Entwickelt für Häuser, Büros und Räume, die höchste Stabilität, Energieeffizienz und Einfachheit verlangen.",
        f1_title: "NEXO Radar & BLE-Kopplung",
        f1_desc: "Erkennt Module in der Nähe automatisch per Bluetooth Low Energy und verbindet sie in Sekunden mit Ihrem WLAN.",
        f2_title: "Telemetrie, Sicherungen & Zisterne",
        f2_desc: "Überwachen Sie Kilowatt (kW), Spannung (V) und Stromstärke (A) sowie Füllstand und Pumpe der Zisterne in Echtzeit.",
        f3_title: "Intelligente Zeitpläne",
        f3_desc: "Programmieren Sie automatische Ein- und Ausschaltzeiten nach Wochentagen für Licht, Pumpen oder Klimaanlagen.",
        f4_title: "NEXO Sicherheit & Zugang",
        f4_desc: "Verwalten Sie smarte Schlösser (demnächst), Master-PINs und die Notfall-Taste 'ALLES AUS'.",
        f5_title: "Mehrsprachige Oberfläche",
        f5_desc: "Wechseln Sie in der App sofort zwischen Spanisch, Englisch, Deutsch und Französisch.",
        f6_title: "NexoBot Assistent & Support",
        f6_desc: "Integrierte Diagnose in der App mit intelligentem Assistenten und direktem Draht zum technischen Support.",
        app_tag: "ECHTE APP-VORSCHAU",
        app_title: "Entdecken Sie jeden Bildschirm von NEXO",
        app_sub: "Klicken Sie auf die einzelnen Bereiche, um die echte Bedienung in der mobilen App zu sehen.",
        tab_panel: "Hauptpanel & Radar",
        tab_energy: "Systeme & Sicherungen",
        tab_wifi: "Start & Geräte",
        tab_timer: "Support & Status",
        man_tag: "SCHRITT-FÜR-SCHRITT-ANLEITUNG",
        man_title: "Schnellstart-Handbuch",
        man_sub: "Richten Sie Ihr Konto ein, koppeln Sie Ihre NEXO-Module und automatisieren Sie Ihr Zuhause in unter 3 Minuten.",
        m1_title: "Profil & Haus-ID erstellen",
        m1_desc: "Öffnen Sie die NEXO-App, registrieren Sie sich per E-Mail oder Google und vergeben Sie eine eindeutige Haus-ID.",
        m2_title: "Modul per Bluetooth koppeln",
        m2_desc: "Aktivieren Sie Bluetooth und Standort, tippen Sie auf SCANNEN, wählen Sie Ihr WLAN und geben Sie das Passwort ein.",
        m3_title: "Kategorie zuweisen & benennen",
        m3_desc: "Das Modul erscheint im NEXO Radar. Tippen Sie auf + Licht, + Steckdose oder + Sicherung und benennen Sie es über ✏️.",
        m4_title: "Zeitpläne & Verbrauch prüfen",
        m4_desc: "Tippen Sie auf ⏱️ für automatische Schaltzeiten. Unter Systeme sehen Sie Zisterne, Sicherungen und den Status live.",
        faq_title: "Häufig gestellte Fragen",
        q1: "Was passiert, wenn ich mein WLAN-Passwort ändere?",
        a1: "Tippen Sie einfach auf das Signalsymbol 📶 neben dem Gerät in der App und senden Sie die neuen WLAN-Daten.",
        q2: "Kann ich mein Zuhause auch aus dem Ausland steuern?",
        a2: "Ja. Über verschlüsseltes MQTT SSL haben Sie weltweit Zugriff auf alle Schalter und Energiedaten.",
        q3: "Wie funktioniert die Taste 'ALLES AUS'?",
        a3: "Alle aktiven Lichter und Steckdosen werden sofort ausgeschaltet und bei 'WIEDERHERSTELLEN' exakt reaktiviert.",
        q4: "Entsprechen die Geräte den europäischen Normen?",
        a4: "Ja, 230V AC 50Hz, flammhemmendes Gehäuse UL94 V-0 sowie CE / RoHS-Konformität.",
        ben_tag: "WARUM NEXO?",
        ben_title: "Echte Vorteile für Nutzer und Installateure",
        b1_title: "Spürbare Energieeinsparung",
        b1_desc: "Vermeiden Sie unnötigen Stromverbrauch durch ungenutzte Geräte dank Einzelkreis-Messung.",
        b2_title: "Keine teuren Gateways",
        b2_desc: "Direkte WLAN- und Bluetooth-Verbindung ohne zusätzliche Hubs oder monatliche Abo-Gebühren.",
        b3_title: "Saubere modulare Montage",
        b3_desc: "Kompakte Unterputz- und Hutschienen-Module für schnelle Installation ohne Umbauarbeiten.",
        dl_tag: "JETZT VERFÜGBAR",
        dl_title: "Holen Sie sich NEXO auf Ihr Smartphone",
        dl_sub: "Laden Sie die offizielle Android-App herunter. Die native iOS-Version für den App Store folgt in Kürze.",
        dl_android_sub: "DIREKTER APK / ANDROID DOWNLOAD",
        dl_ios_sub: "DEMNÄCHST",
        soon_badge: "Bald",
        dl_note: "Kompatibel mit Android 8.0+ · Mit Bluetooth Low Energy (BLE) und Cloud-Synchronisation.",
        footer_desc: "Intelligente Hausautomation, Energietelemetrie und Systemsteuerung für moderne Räume.",
        footer_nav: "Navigation",
        footer_support: "Technischer Support",
        footer_faq: "FAQ",
        screens: {
            panel: {
                badge: "ZENTRALE STEUERUNG",
                title: "Schalttafel & NEXO Radar",
                desc: "Behalten Sie alle Bereiche Ihres Zuhauses im Blick. Das NEXO Radar erkennt neue Module automatisch.",
                bullets: [
                    "✔ Sofortiges Schalten mit ALLES AUS",
                    "✔ NEXO Radar mit Scan und + Neu",
                    "✔ Direkter Zugriff auf Support und Status"
                ]
            },
            energia: {
                badge: "SYSTEME & TELEMETRIE",
                title: "Zisterne, Sicherungen & Schloss",
                desc: "Steuern Sie Zisterne (Füllstand und Pumpe), Sicherungen (Allgemeinlasten) und Schloss zentral.",
                bullets: [
                    "✔ Zisterne mit Füllstand und Pumpe aktiv",
                    "✔ Sicherungen und Allgemeinlasten",
                    "✔ NEXO Sicherheit Schloss-Modul"
                ]
            },
            wifi: {
                badge: "STARTANSICHT",
                title: "Meine Geräte, Kundendienst & Sicherheit",
                desc: "Starten Sie direkt in Meine Geräte, Kundendienst oder NEXO Sicherheit.",
                bullets: [
                    "✔ Schneller Zugriff auf Meine Geräte",
                    "✔ Integrierter Kundendienst",
                    "✔ NEXO Sicherheit und Hell/Dunkel-Schalter"
                ]
            },
            timer: {
                badge: "DIAGNOSE & STATUS",
                title: "Technischer Support & Systemstatus",
                desc: "Prüfen Sie den Systemstatus, nutzen Sie den NexoBot oder kontaktieren Sie den Support.",
                bullets: [
                    "✔ Status- und Diagnoseansicht in Echtzeit",
                    "✔ Support und Assistent direkt erreichbar",
                    "✔ ALLES AUS jederzeit griffbereit"
                ]
            }
        }
    },
    fr: {
        nav_features: "Fonctions",
        nav_app: "L'Application",
        nav_manual: "Manuel Utilisateur",
        nav_benefits: "Avantages",
        nav_download: "Télécharger",
        hero_badge: "ÉCOSYSTÈME DOMOTIQUE NOUVELLE GÉNÉRATION",
        hero_title_1: "Votre maison et vos espaces sous",
        hero_title_2: "contrôle absolu.",
        hero_subtitle: "Gérez l'éclairage, les prises connectées, les disjoncteurs DIN, la citerne et la sécurité depuis une seule application minimaliste.",
        hero_btn_android: "Télécharger pour Android",
        hero_btn_demo: "Explorer l'interface",
        stat_latency: "Réponse MQTT",
        stat_pairing: "Appairage Instantané",
        stat_standard: "Norme Européenne",
        feat_tag: "FONCTIONNALITÉS CLÉS",
        feat_title: "Tout le contrôle de votre maison dans votre poche",
        feat_sub: "Conçue pour les maisons, bureaux et espaces exigeant fiabilité, économies d'énergie et simplicité.",
        f1_title: "Radar NEXO & Appairage BLE",
        f1_desc: "Détecte automatiquement les modules proches via Bluetooth Low Energy et les connecte à votre Wi-Fi en quelques secondes.",
        f2_title: "Télémétrie, Disjoncteurs & Citerne",
        f2_desc: "Suivez en direct les kilowatts (kW), la tension (V) et l'ampérage (A) ainsi que le niveau et la pompe de citerne.",
        f3_title: "Minuteries Intelligentes",
        f3_desc: "Programmez l'allumage et l'extinction automatiques par jour et par créneau horaire pour l'éclairage ou les pompes.",
        f4_title: "Sécurité Nexo & Accès",
        f4_desc: "Gérez les serrures connectées (bientôt), codes PIN maîtres et bouton d'urgence 'TOUT ÉTEINDRE'.",
        f5_title: "Interface Multilingue",
        f5_desc: "Basculez instantanément entre Espagnol, Anglais, Allemand et Français dans l'application.",
        f6_title: "Assistant NexoBot & Support",
        f6_desc: "Diagnostic intégré dans l'application avec assistant intelligent et accès direct au support technique.",
        app_tag: "APERÇU RÉEL DE L'APP",
        app_title: "Explorez chaque écran de NEXO",
        app_sub: "Cliquez sur chaque onglet pour découvrir l'expérience réelle dans l'application mobile.",
        tab_panel: "Panneau Principal & Radar",
        tab_energy: "Systèmes & Disjoncteurs",
        tab_wifi: "Accueil & Appareils",
        tab_timer: "Support & État",
        man_tag: "GUIDE ÉTAPE PAR ÉTAPE",
        man_title: "Manuel d'Utilisation Rapide",
        man_sub: "Configurez votre compte, associez vos modules NEXO et automatisez votre maison en moins de 3 minutes.",
        m1_title: "Créez votre Profil & ID Maison",
        m1_desc: "Ouvrez l'application NEXO, inscrivez-vous avec Email ou Google et définissez un ID Maison unique synchronisé dans le cloud.",
        m2_title: "Associez votre Module via Bluetooth",
        m2_desc: "Activez le Bluetooth et la localisation, appuyez sur SCANNER, choisissez votre réseau Wi-Fi et saisissez le mot de passe.",
        m3_title: "Attribuez une Catégorie",
        m3_desc: "Le module apparaît dans le Radar NEXO. Appuyez sur + Lumière, + Prise ou + Disjoncteur et renommez-le avec ✏️.",
        m4_title: "Programmez & Surveillez",
        m4_desc: "Appuyez sur l'horloge ⏱️ pour fixer les horaires automatiques. Dans Systèmes, suivez Citerne, Disjoncteurs et l'état en direct.",
        faq_title: "Questions Fréquentes",
        q1: "Que faire si je change le mot de passe Wi-Fi ?",
        a1: "Appuyez simplement sur l'icône signal 📶 à côté du module dans l'app et envoyez le nouveau réseau Wi-Fi sans rien démonter.",
        q2: "Puis-je contrôler ma maison depuis l'étranger ?",
        a2: "Oui. Grâce au protocole sécurisé MQTT SSL, vous pilotez vos équipements et voyez la consommation partout dans le monde.",
        q3: "Comment fonctionne le bouton 'TOUT ÉTEINDRE' ?",
        a3: "Il coupe instantanément tous les appareils actifs en mémorisant leur état pour tout rétablir d'un simple clic.",
        q4: "Les modules respectent-ils les normes électriques européennes ?",
        a4: "Oui : 230V AC 50Hz, boîtier ignifuge UL94 V-0 et conformité CE / RoHS.",
        ben_tag: "POURQUOI CHOISIR NEXO ?",
        ben_title: "Des avantages concrets pour utilisateurs et installateurs",
        b1_title: "Économies d'Énergie Prouvées",
        b1_desc: "Évitez que des équipements restent allumés sans usage grâce au suivi énergétique par circuit.",
        b2_title: "Aucun Hub Coûteux",
        b2_desc: "Connexion directe en Wi-Fi et Bluetooth sans passerelle supplémentaire ni abonnement mensuel.",
        b3_title: "Installation Modulaire Propre",
        b3_desc: "Modules ultra-compacts pour boîtiers muraux standard et rail DIN sans gros travaux.",
        dl_tag: "DISPONIBLE MAINTENANT",
        dl_title: "Installez NEXO sur votre smartphone",
        dl_sub: "Téléchargez l'application officielle Android dès aujourd'hui. Version native iOS App Store disponible très prochainement.",
        dl_android_sub: "TÉLÉCHARGEMENT DIRECT APK / ANDROID",
        dl_ios_sub: "BIENTÔT DISPONIBLE",
        soon_badge: "Bientôt",
        dl_note: "Compatible Android 8.0+ · Avec Bluetooth Low Energy (BLE) et synchronisation cloud.",
        footer_desc: "Solutions de domotique intelligente, télémétrie énergétique et contrôle de systèmes pour espaces modernes.",
        footer_nav: "Navigation",
        footer_support: "Support Technique",
        footer_faq: "FAQ",
        screens: {
            panel: {
                badge: "CONTRÔLE CENTRALISÉ",
                title: "Panneau de Contrôle & Radar NEXO",
                desc: "Visualisez toutes les zones de votre espace en un clin d'œil. Le Radar NEXO détecte automatiquement les modules proches.",
                bullets: [
                    "✔ Commutation instantanée avec TOUT ÉTEINDRE",
                    "✔ Radar NEXO avec scan et bouton + Nouveau",
                    "✔ Accès direct au Support et à l'État"
                ]
            },
            energia: {
                badge: "SYSTÈMES & TÉLÉMÉTRIE",
                title: "Citerne, Disjoncteurs & Serrure Nexo",
                desc: "Accédez à Citerne (Niveau et Pompe actif), Disjoncteurs (Charges Générales) et Serrure depuis un seul écran.",
                bullets: [
                    "✔ Suivi et contrôle de la citerne",
                    "✔ Gestion des disjoncteurs et charges générales",
                    "✔ Module Serrure · Sécurité Nexo"
                ]
            },
            wifi: {
                badge: "ACCÈS PRINCIPAL",
                title: "Mes Appareils, Service Technique & Sécurité",
                desc: "Accédez en un clic à Mes Appareils, Service Technique ou Sécurité Nexo.",
                bullets: [
                    "✔ Accès rapide à Mes Appareils",
                    "✔ Service Technique intégré",
                    "✔ Section Sécurité Nexo et thème clair/sombre"
                ]
            },
            timer: {
                badge: "DIAGNOSTIC & ÉTAT",
                title: "Support Technique & État du Système",
                desc: "Consultez l'état des modules, l'assistant NexoBot ou contactez le support technique.",
                bullets: [
                    "✔ Vue d'État et diagnostic en temps réel",
                    "✔ Support technique et assistant intégré",
                    "✔ Bouton TOUT ÉTEINDRE toujours accessible"
                ]
            }
        }
    }
};

let currentLang = localStorage.getItem("nexo-web-lang") || "es";
let currentScreen = "panel";

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initNavigation();
    initHeroInteractiveDemo();
    initShowcaseTabs();
    initManualAndFaq();
    initScrollReveal();
    initDownloadFeedback();
});

/* --- 1. Dark / Light Theme --- */
function initTheme() {
    const savedTheme = localStorage.getItem("nexo-web-theme") || "dark";
    applyTheme(savedTheme);

    const btnTheme = document.getElementById("btn-theme-toggle");
    if (btnTheme) {
        btnTheme.addEventListener("click", () => {
            const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nexo-web-theme", theme);
    const icon = document.getElementById("theme-icon");
    if (icon) {
        icon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
}

/* --- 2. Multilingual Switcher --- */
function initLanguage() {
    const btnToggle = document.getElementById("btn-lang-toggle");
    const menu = document.getElementById("lang-menu");

    if (btnToggle && menu) {
        btnToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            menu.classList.toggle("open");
        });

        document.addEventListener("click", () => {
            menu.classList.remove("open");
        });

        menu.querySelectorAll("button[data-lang]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const selected = btn.getAttribute("data-lang");
                setLanguage(selected);
                menu.classList.remove("open");
            });
        });
    }

    setLanguage(currentLang);
}

function setLanguage(lang) {
    if (!i18nData[lang]) lang = "es";
    currentLang = lang;
    localStorage.setItem("nexo-web-lang", lang);
    document.documentElement.lang = lang;

    const label = document.getElementById("current-lang-label");
    if (label) label.textContent = lang.toUpperCase();

    document.querySelectorAll("#lang-menu button").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });

    const dict = i18nData[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    updateShowcaseContent(currentScreen);
}

/* --- 3. Mobile Menu --- */
function initNavigation() {
    const hamburger = document.getElementById("btn-hamburger");
    const navLinks = document.getElementById("nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
            });
        });
    }
}

/* --- 4. Hero Interactive Phone Demo --- */
function initHeroInteractiveDemo() {
    const cards = document.querySelectorAll("[data-mock-toggle]");
    const wattsDisplay = document.getElementById("hero-watts-display");

    cards.forEach((card) => {
        card.addEventListener("click", () => {
            card.classList.toggle("active");
            const sw = card.querySelector(".mock-switch");
            if (sw) sw.classList.toggle("on");

            const activeCount = document.querySelectorAll("[data-mock-toggle].active").length;
            if (wattsDisplay) {
                const simulatedKw = (activeCount * 0.48).toFixed(2);
                wattsDisplay.textContent = `${simulatedKw} kW · 220V`;
            }
        });
    });
}

/* --- 5. App Interface Showcase Tabs --- */
function initShowcaseTabs() {
    const tabs = document.querySelectorAll("#showcase-tabs .tab-btn");
    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");

            const screenId = tab.getAttribute("data-screen");
            currentScreen = screenId;

            document.querySelectorAll(".screen-view").forEach((view) => {
                view.classList.remove("active");
            });
            const targetView = document.getElementById("screen-" + screenId);
            if (targetView) targetView.classList.add("active");

            updateShowcaseContent(screenId);
        });
    });
}

function updateShowcaseContent(screenId) {
    const screenDict = i18nData[currentLang]?.screens?.[screenId];
    if (!screenDict) return;

    const badge = document.getElementById("sc-badge");
    const title = document.getElementById("sc-title");
    const desc = document.getElementById("sc-desc");
    const bullets = document.getElementById("sc-bullets");

    if (badge) badge.textContent = screenDict.badge;
    if (title) title.textContent = screenDict.title;
    if (desc) desc.textContent = screenDict.desc;
    if (bullets && Array.isArray(screenDict.bullets)) {
        bullets.innerHTML = screenDict.bullets.map((item) => `<li>${item}</li>`).join("");
    }
}

/* --- 6. Manual Steps & FAQ Accordion --- */
function initManualAndFaq() {
    const steps = document.querySelectorAll(".step-item");
    steps.forEach((step) => {
        step.addEventListener("click", () => {
            steps.forEach((s) => s.classList.remove("active"));
            step.classList.add("active");
        });
    });

    const accordions = document.querySelectorAll(".accordion-item");
    accordions.forEach((item) => {
        const header = item.querySelector(".accordion-header");
        if (header) {
            header.addEventListener("click", () => {
                const isOpen = item.classList.contains("open");
                accordions.forEach((acc) => acc.classList.remove("open"));
                if (!isOpen) item.classList.add("open");
            });
        }
    });
}

/* --- 7. Scroll Reveal --- */
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
        reveals.forEach((el) => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    reveals.forEach((el) => observer.observe(el));
}

/* --- 8. Android Download Feedback --- */
function initDownloadFeedback() {
    const btnAndroid = document.getElementById("btn-download-android");
    const feedback = document.getElementById("dl-feedback");

    if (btnAndroid && feedback) {
        btnAndroid.addEventListener("click", () => {
            const messages = {
                es: "🚀 Descargando NEXO-Domotica.apk... Si tu navegador pide permiso, acepta instalar aplicaciones de fuentes conocidas.",
                en: "🚀 Downloading NEXO-Domotica.apk... If prompted by Android, allow installation from trusted sources.",
                de: "🚀 NEXO-Domotica.apk wird heruntergeladen... Bitte erlaube bei Bedarf die Installation aus bekannten Quellen.",
                fr: "🚀 Téléchargement de NEXO-Domotica.apk... Autorisez l'installation si votre appareil le demande."
            };
            feedback.textContent = messages[currentLang] || messages.es;
            feedback.style.color = "var(--cyan)";
        });
    }
}