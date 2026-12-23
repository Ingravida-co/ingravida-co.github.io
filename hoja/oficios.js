// De como se dice a como se escribe. Regla: la columna de la derecha nunca agrega algo que la persona no dijo.
// #  como se dice | área | cargos | palabras para buscarlo
// -  como se dice | como se escribe | fortaleza | número típico (opcional; [sin número/con {n}])
// c  cursos frecuentes en ese oficio      s  programas y herramientas      v  lo que la herramienta comenta al escogerlo (entre “ ”, lo que dice la gente)
const OFICIOS = `
# Atendí mesas | servicio a la mesa | Mesera, Mesero, Auxiliar de mesa, Barista | restaurante cafe bar bartender
v Te acordabas de quién pidió sin cebolla. Eso es memoria.
- Tomaba pedidos | Toma de pedidos y atención en mesa | atención en mesa
- Me tocaban muchas mesas | Atención de [varias/hasta {n}] mesas por turno | atención de varias mesas a la vez | 10
- Calmaba clientes bravos | Manejo de reclamos y solución de problemas con clientes | solución de reclamos
- Cobraba y cuadraba la caja | Manejo de caja y cuadre al cierre | manejo de caja
- Les enseñaba a los nuevos | Entrenamiento de personal nuevo | entrenamiento de personal
- Abría o cerraba el local | Apertura o cierre del local | responsabilidad con el local
- Hacía cafés o bebidas | Preparación de bebidas | preparación de bebidas
- Dejaba todo limpio y montado | Limpieza y montaje del salón | orden y limpieza
c Manipulación de alimentos, Servicio al cliente, Barismo, Coctelería
s Datáfono, Caja registradora, Sistema de pedidos
# Cociné | cocina | Auxiliar de cocina, Cocinera, Cocinero, Panadera, Panadero | restaurante comida chef pasteleria reposteria parrilla
v “Ya casi sale”. Y salía.
- Dejaba todo picado y listo | Alistamiento de ingredientes | alistamiento de ingredientes
- Sacaba los platos a tiempo | Preparación y salida de platos a tiempo | manejo de tiempos en cocina
- Cocinaba para mucha gente | Preparación de comida para [muchas/hasta {n}] personas al día | cocina en volumen | 80
- Hacía el pan | Elaboración de pan | panadería
- Hacía los postres | Elaboración de postres | repostería
- Revisaba que nada se dañara | Control de conservación de alimentos | conservación de alimentos
- Pedía lo que hacía falta | Pedido de ingredientes e insumos | manejo de pedidos
- Me inventaba el menú | Planeación del menú | planeación de menús
- Dejaba la cocina lista | Limpieza de cocina y equipos | higiene en cocina
c Manipulación de alimentos, Cocina, Panadería, Pastelería, Buenas prácticas de manufactura (BPM)
s Horno industrial, Freidora, Plancha y parrilla
# Vendí en un local | ventas en punto de venta | Vendedora, Vendedor, Asesora comercial, Asesor comercial, Impulsadora | almacen tienda ropa celulares comercio
v “Solo estoy mirando”. Y terminaba comprando.
- Atendía al que entrara | Atención a clientes en punto de venta | atención a clientes
- Les ayudaba a escoger | Asesoría a clientes sobre producto | asesoría a clientes
- Convencía al que estaba dudando | Cierre de ventas | cierre de ventas
- Cumplía la meta del mes | Cumplimiento de la meta mensual de ventas | cumplimiento de metas
- Organizaba la vitrina | Exhibición de producto y vitrinas | exhibición de producto
- Contaba la mercancía | Conteo e inventario de mercancía | control de inventario
- Hacía cambios y garantías | Trámite de cambios y garantías | manejo de garantías
- Cobraba y facturaba | Facturación y cobro | facturación
- Les avisaba a los clientes por WhatsApp | Seguimiento a clientes por mensajes | seguimiento a clientes
c Servicio al cliente, Técnicas de ventas, Exhibición y vitrinismo, Excel
s Datáfono, Caja registradora, Sistema de facturación, Excel
# Vendí por mi cuenta | ventas independientes | Vendedora independiente, Vendedor independiente, Emprendedora, Emprendedor, Comerciante | catalogo whatsapp revista negocio propio emprendimiento rebusque
v Gerencia, ventas, bodega y domicilios: todo eso eras tú.
- Mandaba fotos y precios | Envío de catálogo y precios a clientes | venta por canales digitales
- Les escribía a los que no volvían | Seguimiento a clientes para nuevas compras | seguimiento a clientes
- Perseguía a los que me debían | Cobro y recuperación de cartera | recuperación de cartera
- Conseguía más barato para revender | Compra de mercancía y negociación con proveedores | negociación
- Empacaba y mandaba los pedidos | Preparación y despacho de pedidos | despacho de pedidos
- Anotaba las cuentas en un cuaderno | Registro de ventas y gastos | registro de cuentas
- Vendía en ferias o en la calle | Venta directa al público | venta directa
- Hacía yo lo que vendía | Elaboración propia de los productos | producción propia
c Emprendimiento, Ventas, Marketing digital, Contabilidad básica
s WhatsApp Business, Instagram y Facebook, Pagos digitales, Excel
# Manejé una caja | manejo de caja | Cajera, Cajero, Auxiliar de caja | supermercado banco peaje recaudo
v “¿No tiene más sencillo?”, unas cien veces al día.
- Cobraba rápido | Registro y cobro de productos | registro y cobro
- Cuadraba al final del día | Cuadre de caja al cierre del turno | cuadre de caja
- Revisaba que los billetes fueran buenos | Verificación de billetes | verificación de dinero
- Consignaba la plata | Consignaciones y entrega de dinero | manejo de valores
- Atendía filas largas | Atención al público en horas de alta demanda | atención en horas pico
- Recibía pagos de servicios o giros | Recaudo de pagos de servicios o giros | recaudo
- Calmaba al que llegaba bravo | Manejo de reclamos en caja | solución de reclamos
- Hacía facturas | Facturación | facturación
c Servicio al cliente, Manejo de caja, Excel
s Datáfono, Caja registradora, Sistema POS, Excel
# Hice domicilios | domicilios y mensajería | Domiciliaria, Domiciliario, Mensajera, Mensajero | moto rappi didi bicicleta reparto
v “Es la casa de la reja blanca”. Y llegabas.
- Me sabía todas las direcciones | Conocimiento de direcciones y rutas de la ciudad | conocimiento de rutas
- Hacía muchas entregas | Entrega de [varios/hasta {n}] pedidos al día | cumplimiento en entregas | 25
- Respondía por la plata | Recaudo de pagos y entrega de cuentas | manejo de dinero
- Daba la cara cuando algo llegaba mal | Solución de novedades con clientes y comercios | solución de problemas
- Le hacía mantenimiento a la moto | Cuidado y mantenimiento básico del vehículo | mantenimiento de vehículo
- Usaba Rappi, DiDi u otra app | Entregas por aplicaciones móviles | uso de aplicaciones de entrega
- Hacía vueltas en bancos y oficinas | Diligencias bancarias y de oficina | diligencias externas
c Seguridad vial, Manejo defensivo, Servicio al cliente, Mecánica básica de motos
s Waze y Google Maps, Aplicaciones de entrega, Pagos digitales
# Manejé carro, bus o camión | conducción | Conductora, Conductor, Taxista, Conductor de bus, Conductor de camión | taxi uber chofer transporte tractomula escolar
v En hora pico y sin perder la paciencia. Casi siempre.
- Transportaba pasajeros | Transporte de pasajeros | transporte de pasajeros
- Llevaba carga | Transporte y entrega de carga | transporte de carga
- Viajaba de una ciudad a otra | Viajes por carretera entre ciudades | manejo en carretera
- Revisaba el carro antes de salir | Revisión del vehículo antes de cada viaje | revisión del vehículo
- Llenaba las planillas | Diligenciamiento de planillas y documentos de viaje | control de documentos
- Cargaba y descargaba | Cargue y descargue de mercancía | cargue y descargue
- Nunca me accidenté | Conducción sin accidentes | conducción segura
- Cuidaba la gasolina | Control del consumo de combustible | control de gastos del vehículo
c Manejo defensivo, Seguridad vial, Primeros auxilios, Transporte de mercancías peligrosas
s Waze y Google Maps, GPS
# Trabajé en bodega | bodega y logística | Auxiliar de bodega, Auxiliar de logística, Almacenista, Operaria de bodega, Operario de bodega | inventario despacho alistamiento picking centro de distribucion
v Si algo se perdía, te preguntaban a ti.
- Recibía la mercancía | Recepción de mercancía | recepción de mercancía
- Revisaba que llegara completa | Verificación de mercancía recibida | verificación de mercancía
- Armaba los pedidos | Alistamiento de pedidos | alistamiento de pedidos
- Contaba lo que había | Conteo e inventario de existencias | control de inventario
- Cargaba y descargaba camiones | Cargue y descargue de camiones | cargue y descargue
- Manejaba el montacargas | Operación de montacargas | operación de montacargas
- Etiquetaba y empacaba | Etiquetado y empaque de productos | empaque
- Despachaba con guías | Despacho de mercancía y manejo de guías | despachos
- Sabía dónde estaba cada cosa | Ubicación y organización de mercancía | organización de bodega
c Logística, Montacargas, Trabajo en alturas, Seguridad y salud en el trabajo (50 horas), Excel
s Lector de código de barras, Montacargas, Estibador, Excel, SAP
# Hice aseo | aseo y servicios generales | Auxiliar de servicios generales, Trabajadora doméstica, Operaria de aseo, Operario de aseo, Camarera | limpieza casa hotel oficios varios cafeteria
v Se nota cuando no se hace. Por eso hay que decirlo.
- Dejaba impecable la casa o la oficina | Limpieza general del lugar | limpieza general
- Arreglaba habitaciones | Arreglo de [/hasta {n} ]habitaciones por turno | arreglo de habitaciones | 12
- Lavaba y planchaba | Lavado y planchado de ropa | lavado y planchado
- Cocinaba donde trabajaba | Preparación de alimentos | preparación de alimentos
- Sabía qué producto va con qué | Manejo de productos de limpieza | manejo de productos de limpieza
- Servía tintos y atendía reuniones | Servicio de cafetería | servicio de cafetería
- Avisaba qué se estaba acabando | Control de insumos de aseo | control de insumos
- Me dejaban las llaves | Manejo de llaves del lugar | manejo de confianza
c Limpieza y desinfección, Manipulación de alimentos, Manejo de residuos, Seguridad y salud en el trabajo (50 horas)
s Aspiradora industrial, Brilladora
# Cuidé a un familiar o adulto mayor | cuidado de personas | Cuidado de un familiar, Cuidadora, Cuidador | abuelo abuela enfermo discapacidad mama papa cuidadora
v Sin horario y sin domingos. Claro que es experiencia.
- Le daba las pastillas a la hora | Control de horarios de medicamentos | manejo de horarios
- Peleaba con la EPS | Gestión de citas y autorizaciones ante la EPS | gestión de trámites
- Iba con esa persona a todas las citas | Acompañamiento a citas médicas | acompañamiento en salud
- Le cocinaba lo que podía comer | Preparación de comidas según la dieta de la persona | preparación de alimentos
- Le ayudaba a bañarse y a moverse | Apoyo en higiene y movilidad | cuidado personal
- Anotaba todo para contarle al médico | Registro de novedades para informar al médico | registro y orden
- Le tomaba la presión | Toma de presión arterial | toma de presión arterial
- Le medía el azúcar | Medición de glucosa | medición de glucosa
- Pasaba la noche pendiente | Acompañamiento nocturno | acompañamiento nocturno
c Primeros auxilios, Cuidado del adulto mayor, Auxiliar de enfermería, Soporte vital básico
s Tensiómetro, Glucómetro
# Cuidé niños | cuidado de niños | Niñera, Niñero, Auxiliar de primera infancia, Madre comunitaria | jardin infantil guarderia hogar bebes
v Negociar con alguien de tres años también es negociar.
- Los llevaba y los recogía del colegio | Acompañamiento de niños al colegio | acompañamiento de niños
- Les ayudaba con las tareas | Apoyo en tareas escolares | apoyo escolar
- Me inventaba juegos | Planeación de juegos y actividades | actividades para niños
- Cuidaba varios a la vez | Cuidado de [varios/hasta {n}] niños a la vez | cuidado de varios niños | 4
- Cuidaba bebés | Cuidado de bebés | cuidado de bebés
- Les daba de comer | Alimentación de niños | alimentación de niños
- Les contaba a los papás cómo les fue | Informe a los padres | comunicación con padres
- Sabía qué hacer si se caían | Atención de accidentes menores | atención de accidentes menores
c Primera infancia, Primeros auxilios, Manipulación de alimentos, Recreación
# Trabajé en construcción | construcción | Ayudante de construcción, Oficial de construcción, Albañil, Maestro de obra, Pintor | obra estuco enchape drywall
v Hay gente viviendo en algo que tú levantaste.
- Hacía mezcla y pegaba ladrillo | Preparación de mezclas y mampostería | mampostería
- Entendía los planos | Lectura básica de planos | lectura de planos
- Decía cuánto material faltaba | Cálculo de materiales para la obra | cálculo de materiales
- Tenía ayudantes a cargo | Coordinación de[/ {n}] ayudantes | coordinación de personal | 3
- Pintaba | Pintura de obra | pintura
- Estucaba | Aplicación de estuco | estuco
- Pegaba baldosa | Enchape de pisos y paredes | enchape
- Usaba casco, arnés y todo | Cumplimiento de normas de seguridad en obra | seguridad en obra
- Dejaba todo limpio al entregar | Aseo y entrega final de obra | entrega de obra
c Trabajo en alturas, Seguridad y salud en el trabajo (50 horas), Construcción en seco, Lectura de planos
s Taladro y pulidora, Mezcladora, Andamios
# Arreglé uñas o cabello | belleza | Manicurista, Estilista, Barbero, Barbera, Peluquera, Peluquero | peluqueria barberia salon spa cejas pestañas maquillaje
v Te contaban la vida entera y no te temblaba la mano.
- Tenía la agenda llena | Programación de citas y manejo de agenda | manejo de agenda
- La gente volvía conmigo | Fidelización de clientela propia | fidelización de clientes
- Desinfectaba todo entre cliente y cliente | Limpieza y desinfección de herramientas | bioseguridad
- Hacía uñas semipermanentes | Manicura semipermanente | manicura semipermanente
- Hacía uñas acrílicas | Uñas acrílicas | uñas acrílicas
- Cortaba el pelo | Corte de cabello | corte de cabello
- Tinturaba | Aplicación de color en cabello | color de cabello
- Maquillaba | Maquillaje | maquillaje
- Hacía cejas | Diseño de cejas | diseño de cejas
- Compraba mis materiales | Compra de insumos | compra de insumos
- Subía mis trabajos a Instagram | Promoción del servicio en redes sociales | promoción en redes
c Bioseguridad, Manicura y pedicura, Barbería, Colorimetría, Maquillaje
s Esterilizador, Lámpara UV, Máquina de corte
# Ayudé en una oficina | apoyo administrativo | Auxiliar administrativa, Auxiliar administrativo, Recepcionista, Secretaria, Secretario | asistente archivo recepcion
v La impresora solo te hacía caso a ti.
- Contestaba el teléfono | Atención telefónica | atención telefónica
- Recibía a la gente | Recepción de visitantes | recepción
- Hacía los Excel | Registro y actualización de datos en Excel | manejo de Excel
- Sabía dónde estaba todo | Organización del archivo | organización de archivo
- Redactaba cartas y correos | Redacción de cartas y correos | redacción
- Le manejaba la agenda al jefe | Manejo de agenda y reuniones | manejo de agenda
- Hacía las vueltas | Trámites bancarios y ante entidades | gestión de trámites
- Perseguía facturas | Seguimiento de facturas y pagos | seguimiento de pagos
c Excel, Gestión documental, Servicio al cliente, Redacción y ortografía
s Excel, Word, PowerPoint, Correo y calendario
# Llevé cuentas | contabilidad | Auxiliar contable, Contadora, Contador, Auxiliar de nómina | facturacion nomina impuestos tesoreria cartera
v Faltaban 200 pesos y no te ibas hasta encontrarlos.
- Registraba facturas | Registro de facturas de compra y venta | registro contable
- Cuadraba los bancos | Conciliaciones bancarias | conciliación bancaria
- Hacía la nómina | Liquidación de nómina | nómina
- Ayudaba con los impuestos | Apoyo en declaraciones de impuestos | apoyo tributario
- Cobraba la cartera | Gestión de cartera | gestión de cartera
- Les pagaba a los proveedores | Pagos a proveedores | pagos a proveedores
- Sacaba los informes del mes | Elaboración de informes mensuales | informes
- Hacía la factura electrónica | Facturación electrónica | facturación electrónica
c Contabilidad, Nómina, Facturación electrónica, Impuestos, NIIF, Excel
s Siigo, World Office, Alegra, SAP, Excel
# Contesté llamadas | servicio al cliente por teléfono | Agente de call center, Asesora de servicio al cliente, Asesor de servicio al cliente, Televendedora, Televendedor | call center bpo chat soporte telemercadeo cobranza
v “No me cuelgue”. Y no colgabas.
- Contestaba llamada tras llamada | Atención de [llamadas entrantes/hasta {n} llamadas al día] | atención telefónica | 60
- Resolvía a la primera | Solución de casos en el primer contacto | solución en el primer contacto
- Aguantaba gritos sin perder la calma | Manejo de clientes difíciles | manejo de clientes difíciles
- Vendía por teléfono | Ventas por teléfono | ventas telefónicas
- Respondía chats y correos | Atención por chat y correo | atención por chat
- Registraba cada caso | Registro de casos en el sistema | registro de casos
- Cobraba deudas | Gestión de cobro telefónico | cobranza
- Atendía en inglés | Atención a clientes en inglés | atención en inglés
c Servicio al cliente, Inglés, Ventas, Excel
s CRM, Excel, Telefonía por computador
# Vigilé | vigilancia y seguridad | Guarda de seguridad, Vigilante, Portera, Portero, Supervisor de seguridad | celador porteria conjunto escolta
v A las 3 de la mañana alguien tenía que estar despierto.
- Controlaba quién entraba | Control de ingreso y salida de personas | control de acceso
- Miraba las cámaras | Monitoreo de cámaras | monitoreo de cámaras
- Hacía rondas | Rondas de vigilancia | rondas de vigilancia
- Anotaba todo en la minuta | Registro de novedades en minuta | registro de novedades
- Recibía paquetes y cartas | Recepción y entrega de correspondencia | manejo de correspondencia
- Paraba peleas hablando | Manejo de conflictos mediante el diálogo | manejo de conflictos
- Trabajaba de noche | Trabajo en turnos nocturnos | experiencia en turnos nocturnos
- Reaccionaba en emergencias | Atención de emergencias | atención de emergencias
c Vigilancia y seguridad privada, Medios tecnológicos, Primeros auxilios, Manejo de extintores
s Cámaras (CCTV), Radio de comunicaciones, Control de acceso
# Cosí | confección | Operaria de confección, Operario de confección, Modista, Sastre, Patronista | costura ropa taller satelite
v Una cremallera derecha no la pone cualquiera.
- Manejaba la máquina plana | Operación de máquina plana | máquina plana
- Manejaba la fileteadora | Operación de fileteadora | fileteadora
- Cortaba la tela | Corte de tela | corte de tela
- Hacía los moldes | Elaboración de moldes y patrones | patronaje
- Arreglaba ropa | Arreglos y ajustes de prendas | arreglos de ropa
- Revisaba que saliera sin defectos | Control de calidad de prendas | control de calidad
- Cumplía la meta diaria | Cumplimiento de la meta diaria de producción | cumplimiento de metas
- Cosía en la casa por encargo | Confección por encargo desde casa | confección por encargo
c Confección, Patronaje, Control de calidad
s Máquina plana, Fileteadora, Collarín
# Arreglé cosas | mantenimiento y reparaciones | Técnico de mantenimiento, Técnica de mantenimiento, Electricista, Plomero, Mecánico | electricidad plomeria mecanica celulares computadores motos todero
v “Eso ya no tiene arreglo”. Y lo arreglabas.
- Arreglaba daños de luz | Reparación de instalaciones eléctricas | electricidad
- Destapaba y arreglaba tuberías | Reparación de tuberías y desagües | plomería
- Arreglaba carros o motos | Reparación de vehículos | mecánica
- Arreglaba celulares | Reparación de celulares | reparación de celulares
- Arreglaba computadores | Reparación de computadores | reparación de computadores
- Encontraba por qué no prendía | Diagnóstico de fallas | diagnóstico de fallas
- Lo revisaba antes de que se dañara | Mantenimiento preventivo | mantenimiento preventivo
- Daba el precio del arreglo | Cotización de arreglos | cotización
- Me llamaban de urgencia | Atención de urgencias de mantenimiento | atención de urgencias
c Electricidad, Trabajo en alturas, Mecánica, Refrigeración, Seguridad y salud en el trabajo (50 horas)
s Multímetro, Taladro y pulidora, Equipo de soldadura
# Manejé redes o publicidad | redes sociales y publicidad | Community manager, Diseñadora gráfica, Diseñador gráfico, Auxiliar de mercadeo, Creadora de contenido, Creador de contenido | marketing digital mercadeo pauta instagram tiktok
v “Hazlo viral”. Como si fuera un botón.
- Hacía los artes | Diseño de piezas para redes | diseño de piezas
- Grababa y editaba videos | Grabación y edición de video | edición de video
- Escribía los textos | Redacción de textos para publicaciones | redacción
- Contestaba los mensajes | Atención a clientes por mensajes directos | atención por chat
- Le metía plata a los anuncios | Manejo de pauta paga en redes sociales | manejo de pauta
- Miraba qué funcionaba | Análisis de resultados de las publicaciones | análisis de resultados
- Tenía el calendario en la cabeza | Planeación del calendario de publicaciones | planeación de contenidos
- Llevaba la cuenta de los interesados | Registro de clientes potenciales | registro de clientes potenciales
c Marketing digital, Diseño gráfico, Fotografía, Inteligencia artificial
s Canva, CapCut, Photoshop, Meta Business Suite, Herramientas de inteligencia artificial
# Di clases | enseñanza | Docente, Profesora, Profesor, Tutora, Tutor, Instructora, Instructor | colegio tutorias refuerzo academia educacion
v Explicarlo cuatro veces, y a la quinta sonreír.
- Preparaba las clases | Planeación de clases | planeación de clases
- Tenía el salón lleno | Clases a grupos de [/hasta {n} ]estudiantes | manejo de grupo | 35
- Explicaba hasta que entendieran | Refuerzo a estudiantes con dificultades | refuerzo académico
- Hacía y calificaba exámenes | Diseño y calificación de evaluaciones | evaluación
- Hablaba con los papás | Comunicación con padres de familia | comunicación con familias
- Daba clases virtuales | Clases virtuales | enseñanza virtual
- Hacía guías y material | Elaboración de guías y material de clase | material didáctico
- Organizaba salidas y eventos | Organización de actividades escolares | organización de actividades
c Pedagogía, Inclusión educativa, Inglés, Herramientas digitales para educación
s Google Classroom, PowerPoint, Zoom y Google Meet, Canva
# Trabajé en el campo | trabajo agropecuario | Operaria agrícola, Operario agrícola, Mayordomo, Recolectora, Recolector | finca cafe cultivo ganado flores cosecha jornalero
v A las 5 de la mañana ya llevabas medio día.
- Sembraba y cosechaba | Siembra y cosecha | siembra y cosecha
- Recogía café | Recolección de café | recolección de café
- Cuidaba animales | Cuidado y manejo de animales | manejo de animales
- Ordeñaba | Ordeño | ordeño
- Fumigaba y abonaba | Fumigación y abono de cultivos | manejo de cultivos
- Manejaba guadaña o tractor | Operación de maquinaria agrícola | maquinaria agrícola
- Clasificaba y empacaba la cosecha | Clasificación y empaque de cosecha | clasificación y empaque
- Respondía por la finca | Administración de la finca | administración de finca
c Buenas prácticas agrícolas (BPA), Manejo de agroquímicos, Ganadería, Floricultura
s Guadaña, Tractor, Fumigadora
# Trabajé en salud | atención en salud | Auxiliar de enfermería, Enfermera, Enfermero, Auxiliar de farmacia, Auxiliar de odontología | hospital clinica drogueria eps ips
v “No le va a doler”. Y casi nunca dolía.
- Tomaba signos vitales | Toma de signos vitales | toma de signos vitales
- Ponía inyecciones y sueros | Aplicación de inyecciones y líquidos intravenosos | aplicación de medicamentos
- Curaba heridas | Curación de heridas | curación de heridas
- Llenaba la historia clínica | Registro en historia clínica | registro clínico
- Recibía a los pacientes | Recepción de pacientes | recepción de pacientes
- Entregaba medicamentos | Entrega de medicamentos | entrega de medicamentos
- Tomaba muestras | Toma de muestras de laboratorio | toma de muestras
- Acompañaba a la familia | Acompañamiento a familias de pacientes | acompañamiento a familias
c Soporte vital básico, Primeros auxilios, Vacunación, Toma de muestras, Humanización en salud
s Tensiómetro, Historia clínica electrónica
# Nunca he trabajado | organización y apoyo a otras personas | Proyectos y responsabilidades | primer empleo sin experiencia estudiante bachiller joven
v ¿Organizar una fiesta? Presupuesto, logística y un tío difícil.
- Organicé una fiesta o un evento | Organización de un evento de principio a fin | organización de eventos
- Les explicaba a los del salón | Apoyo académico a compañeros de estudio | facilidad para explicar
- Cuidaba a mis hermanos menores | Cuidado de niños en casa | cuidado de niños
- Arreglo los celulares de la familia | Soporte básico de celulares | soporte básico
- Ayudé en el barrio o en la iglesia | Voluntariado comunitario | trabajo en equipo
- Hice las prácticas | Prácticas de estudio en empresa | experiencia en prácticas
- Vendía cosas en el colegio | Venta de productos por cuenta propia | ventas
- Ayudaba en el negocio de la casa | Apoyo en negocio familiar | apoyo en negocio familiar
c Excel, Inglés, Servicio al cliente, Primeros auxilios
s Word, Excel, PowerPoint, Canva
# Otra cosa |  |  | 
v No estaba en mi lista. Ahora sí está en tu hoja.
- Atendía gente | Atención a clientes | atención a clientes
- Manejaba plata | Manejo de dinero | manejo de dinero
- Tenía gente a cargo | Coordinación de [un equipo/{n} personas] | coordinación de equipo | 5
- Les enseñaba a los nuevos | Entrenamiento de personal nuevo | entrenamiento de personal
- Entregaba a tiempo | Cumplimiento de fechas de entrega | cumplimiento
- Manejaba máquinas o herramientas | Operación de máquinas y herramientas | manejo de herramientas
- Hacía informes | Elaboración de informes | elaboración de informes
- Resolvía lo que saliera | Solución de problemas del día a día | solución de problemas
c Servicio al cliente, Excel, Seguridad y salud en el trabajo (50 horas)
s Excel, Word
`.trim().split('\n# ').map(b => {
  const [cab, ...L] = b.replace(/^# /, '').split('\n'), [dicho, area, cargos, busca] = cab.split('|').map(x => x.trim()), corta = x => x.split(',').map(y => y.trim()).filter(Boolean);
  return { dicho, area, cargos: corta(cargos), busca, piezas: L.filter(l => l[0] === '-').map(l => { const [d, e, f, n] = l.slice(2).split(/ \| /); return { d: d.trim(), e: e.trim(), f: f.trim(), n: n ? +n : 0 }; }), voz: L.find(l => /^v /.test(l))?.slice(2).trim() || '', cursos: corta(L.find(l => /^c /.test(l))?.slice(2) || ''), sabe: corta(L.find(l => /^s /.test(l))?.slice(2) || '') };
});
const OTRO = OFICIOS.length - 1;
// como se dice · como sale en la experiencia · como sale en el perfil
const LOGROS = [['Me dejaban a cargo', 'responsable del lugar en ausencia del jefe', 'quedé a cargo del lugar en ausencia del jefe'], ['Me subieron de puesto', 'ascenso a un cargo de mayor responsabilidad', 'ascendí a un cargo de mayor responsabilidad'], ['Me volvieron a llamar', 'recontratación por el mismo empleador', 'me volvió a contratar el mismo empleador'], ['Nunca me faltó plata', 'manejo de dinero sin faltantes', 'manejé dinero sin faltantes'], ['Nunca falté ni llegué tarde', 'asistencia y puntualidad sin faltas', 'cumplí el horario sin faltas ni retrasos'], ['Me buscaban a mí', 'preferencia de los clientes por mi atención', 'los clientes preferían que yo los atendiera'], ['Vendía más que los demás', 'mejores ventas del equipo', 'tuve las mejores ventas del equipo'], ['Me inventé una forma más fácil', 'mejora de un proceso de trabajo', 'mejoré un proceso de trabajo'], ['Me dieron un reconocimiento', 'reconocimiento por mi trabajo', 'recibí un reconocimiento por mi trabajo']];
// Lo que no todo el mundo tiene se ofrece en una sola pantalla
const SUMA = [['cursos', 'Hice algún curso'], ['sabe', 'Manejo programas o máquinas'], ['idiomas', 'Hablo otro idioma'], ['lic', 'Tengo licencia, moto o carro'], ['refs', 'Alguien puede hablar bien de mí'], ['ya', 'Puedo empezar ya']];
const NIVELES = [['Primaria', 'primaria', ''], ['Bachillerato', 'bachillerato', ''], ['Técnico', 'formación técnica', '¿Técnico en qué?'], ['Tecnología', 'formación tecnológica', '¿Tecnología en qué?'], ['Universidad', 'estudios universitarios', '¿Qué carrera?'], ['Posgrado', 'posgrado', '¿Qué posgrado?']];
const CURSOS = ['Servicio al cliente', 'Excel', 'Primeros auxilios', 'Seguridad y salud en el trabajo (50 horas)', 'Manipulación de alimentos', 'Trabajo en alturas', 'Inglés', 'Marketing digital', 'Inteligencia artificial', 'Contabilidad básica', 'Emprendimiento', 'Liderazgo'];
const SABE = ['Word', 'Excel', 'PowerPoint', 'Correo y calendario', 'WhatsApp Business', 'Canva', 'Herramientas de inteligencia artificial'];
const EXCEL = [['Hago listas y sumas', 'básico'], ['Uso fórmulas y filtros', 'intermedio'], ['Manejo tablas dinámicas', 'avanzado']];
const IDIOMAS = ['Inglés', 'Portugués', 'Francés', 'Lengua de señas colombiana'];
const HABLA = [['Entiendo lo básico', 'básico'], ['Me defiendo conversando', 'intermedio'], ['Puedo trabajar en ese idioma', 'avanzado']];
const DISPO = [['Puedo empezar ya', 'inmediata'], ['Tiempo completo', 'tiempo completo'], ['Medio tiempo', 'medio tiempo'], ['Fines de semana', 'fines de semana'], ['Turnos rotativos', 'turnos rotativos'], ['Turnos de noche', 'turnos de noche'], ['Puedo viajar', 'para viajar'], ['Puedo cambiar de ciudad', 'para cambiar de ciudad'], ['Desde la casa', 'trabajo remoto']];
const LICENCIAS = [['A1', 'moto hasta 125 cc'], ['A2', 'moto de más de 125 cc'], ['B1', 'carro particular'], ['B2', 'camión o bus particular'], ['B3', 'tractomula particular'], ['C1', 'carro de servicio público'], ['C2', 'camión o bus de servicio público'], ['C3', 'tractomula de servicio público']];
const TENGO = ['Moto propia', 'Carro propio', 'Tarjeta profesional'];
const RELACION = [['Fue mi jefe', 'Jefe directo'], ['Trabajamos juntos', 'Compañía de trabajo'], ['Fue mi cliente', 'Cliente'], ['Me conoce hace años', 'Referencia personal'], ['Es familia', 'Referencia familiar']];
const LUGARES = ['SENA', 'Comfama', 'Comfenalco', 'Compensar', 'Colsubsidio', 'Cafam', 'Cruz Roja', 'Coursera', 'Platzi'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MUESTRA = [['Calmaba clientes bravos', 'Manejo de reclamos con clientes'], ['Peleaba con la EPS', 'Gestión de citas y autorizaciones'], ['Perseguía a los que me debían', 'Cobro y recuperación de cartera'], ['Les enseñaba a los nuevos', 'Entrenamiento de personal nuevo'], ['Me sabía todas las direcciones', 'Conocimiento de rutas de la ciudad']];
// Lo que suelen pedir las vacantes, escrito de varias maneras (sin tildes)
const PIDEN = [
  ['curso', 'Manipulación de alimentos', /manipula\w* de alimentos|carne de manipul/], ['curso', 'Trabajo en alturas', /\balturas\b/], ['curso', 'Seguridad y salud en el trabajo (50 horas)', /sg ?-?sst|50 horas/], ['curso', 'Primeros auxilios', /primeros auxilios/], ['curso', 'Soporte vital básico', /soporte vital|\bbls\b/], ['curso', 'Montacargas', /montacarg/], ['curso', 'Vigilancia y seguridad privada', /curso\w* de vigilancia|fundamentacion en vigilancia|reentrenamiento/], ['curso', 'Manejo defensivo', /manejo defensivo/], ['curso', 'Servicio al cliente', /curso\w* (de|en) servicio al cliente/],
  ['sabe', 'Excel', /excel|ofimatic|paquete office|microsoft office/], ['sabe', 'Word', /\bword\b|ofimatic|paquete office|microsoft office/], ['sabe', 'PowerPoint', /power ?point/], ['sabe', 'SAP', /\bsap\b/], ['sabe', 'Siigo', /siigo/], ['sabe', 'World Office', /world office/], ['sabe', 'CRM', /\bcrm\b/], ['sabe', 'Datáfono', /datafono/], ['sabe', 'Sistema POS', /\bpos\b/], ['sabe', 'Caja registradora', /caja registradora|manejo de caja/], ['sabe', 'Canva', /canva/], ['sabe', 'Photoshop', /photoshop|suite adobe/], ['sabe', 'Meta Business Suite', /meta ads|facebook ads|meta business|pauta digital/], ['sabe', 'Waze y Google Maps', /waze|google maps/], ['sabe', 'WhatsApp Business', /whatsapp business/],
  ['dispo', 0, /disponibilidad inmediata|ingreso inmediato|contratacion inmediata/], ['dispo', 1, /tiempo completo/], ['dispo', 2, /medio tiempo/], ['dispo', 3, /fines? de semana|domingos?|festivos/], ['dispo', 4, /turnos? rotativ/], ['dispo', 5, /nocturn|turnos? de noche/], ['dispo', 6, /\bviajar\b|disponibilidad de viaj/], ['dispo', 7, /cambio de (ciudad|residencia)/], ['dispo', 8, /remot|teletrabajo|desde casa|home office/],
  ['lic', 'A1', /\ba1\b/], ['lic', 'A2', /\ba2\b/], ['lic', 'B1', /\bb1\b/], ['lic', 'B2', /\bb2\b/], ['lic', 'B3', /\bb3\b/], ['lic', 'C1', /\bc1\b/], ['lic', 'C2', /\bc2\b/], ['lic', 'C3', /\bc3\b/], ['lic', 'Moto propia', /moto propia|contar con moto|tener moto|con moto\b/], ['lic', 'Carro propio', /(carro|vehiculo) propio/], ['lic', 'Tarjeta profesional', /tarjeta profesional/],
  ['idioma', 'Inglés', /\bingles\b|bilingue|english/], ['idioma', 'Portugués', /portugues/], ['idioma', 'Francés', /\bfrances\b/],
  ['estudio', 1, /bachiller/], ['estudio', 2, /\btecnic[oa]s?\b/], ['estudio', 3, /tecnolog[oa]s?\b/], ['estudio', 4, /profesional en|universitari|pregrado/]];
