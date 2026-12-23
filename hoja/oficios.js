// De como se dice a como se escribe. Regla: la columna de la derecha nunca agrega algo que la persona no dijo.
// Comparado con las funciones de la clasificación oficial de ocupaciones (CUOC del DANE, 2026) el 2026-12-23.
// #  como se dice | área | cargos | palabras para buscarlo
// -  como se dice | como se escribe | fortaleza | número típico (opcional; [sin número/con {n}])
//    después de «~», con qué palabras la pide una vacante. Antes del «;», lo que la persona puede decir igual (así sale en la hoja; con «=» se escribe la versión exacta). Después del «;», lo que se reconoce pero sale con la fortaleza. $ son grupos que se repiten
// c  cursos frecuentes en ese oficio      s  programas y herramientas      v  lo que la herramienta comenta al escogerlo (entre “ ”, lo que dice la gente)
const OFICIOS = `
# Atendí mesas | servicio a la mesa | Mesera, Mesero, Auxiliar de mesa, Barista | restaurante cafe bar bartender camarera camarero cafeteria hotel eventos banquetes barman cocteleria anfitriona hostess comidas rapidas
v Te acordabas de quién pidió sin cebolla. Eso es memoria.
- Tomaba pedidos | Toma de pedidos y atención en mesa | atención en mesa ~ $cliente, atención de mesas, servicio a la mesa, toma de comandas ; comandas, atención de comensales, toma de órdenes, servir alimentos, servicio de alimentos, servir platos, registro de órdenes, registro de pedidos
- Me tocaban muchas mesas | Atención de [varias/hasta {n}] mesas por turno | atención de varias mesas a la vez | 10 ~ ; atención simultánea de mesas
- Calmaba clientes bravos | Manejo de reclamos y solución de problemas con clientes | solución de reclamos ~ $reclamos
- Cobraba y cuadraba la caja | Manejo de caja y cuadre al cierre | manejo de caja ~ $caja, $cuadre ; cobro de cuentas
- Les enseñaba a los nuevos | Entrenamiento de personal nuevo | entrenamiento de personal ~ $nuevos
- Recomendaba qué pedir | Recomendación de platos y bebidas | asesoría sobre el menú ~ venta sugerida, venta sugestiva, recomendación de platos ; conocimiento del menú, conocimiento de la carta, sugerir platos, sugerencias a clientes, sugerencia de platos, sugerencias de platos, asesoría sobre menú, asesorar en el menú, asesoría de carta, recomendar platos
- Abría o cerraba el local | Apertura o cierre del local | responsabilidad con el local ~ $apertura
- Hacía cafés o bebidas | Preparación de bebidas | preparación de bebidas ~ ; barista, baristas, barismo, preparación de café, preparación de jugos, preparación de cocteles, coctelería, barman, bartender, bebidas calientes
- Dejaba todo limpio y montado | Limpieza y montaje del salón | orden y limpieza ~ $aseo, montaje de mesas, montaje del salón, montaje y desmontaje=montaje de mesas ; limpieza del restaurante, limpieza de mesas, limpieza del local
c Manipulación de alimentos, Servicio al cliente, Barismo, Coctelería
s Datáfono, Caja registradora, Sistema de pedidos
# Cociné | cocina | Auxiliar de cocina, Cocinera, Cocinero, Panadera, Panadero | restaurante comida chef pasteleria reposteria parrilla ayudante panaderia parrillero asadero comidas rapidas steward lavaplatos loza
v “Ya casi sale”. Y salía.
- Dejaba todo picado y listo | Alistamiento de ingredientes | alistamiento de ingredientes ~ alistamiento de alimentos, mise en place=alistamiento de ingredientes (mise en place) ; porcionado, porcionamiento, picar verduras, corte de verduras, alistamiento de materia prima, alistar insumos
- Sacaba los platos a tiempo | Preparación y salida de platos a tiempo | manejo de tiempos en cocina ~ $cocinar, preparación de platos, elaboración de platos ; emplatado, emplatar, montaje de platos, cocina caliente
- Cocinaba para mucha gente | Preparación de comida para [muchas/hasta {n}] personas al día | cocina en volumen | 80 ~ $cocinar ; casino de alimentación, banquetes, grandes volúmenes, alto volumen, alimentación masiva, cocina industrial
- Hacía el pan | Elaboración de pan | panadería ~ ; panadero, panadera, preparación de pan, productos de panadería, amasar, amasado, hornear, horneado, masas
- Hacía los postres | Elaboración de postres | repostería ~ ; pastelero, pastelera, repostero, repostera, preparación de postres, tortas, productos de pastelería, productos de repostería, pastelería y repostería
- Revisaba que nada se dañara | Control de conservación de alimentos | conservación de alimentos ~ ; fechas de vencimiento, cadena de frío, rotación de alimentos, rotación de productos, almacenamiento de alimentos, PEPS
- Pedía lo que hacía falta | Pedido de ingredientes e insumos | manejo de pedidos ~ pedido de insumos ; pedidos a proveedores, solicitud de insumos, requisiciones, control de insumos, solicitud de materia prima, pedido de materia prima, inventario de insumos
- Me inventaba el menú | Planeación del menú | planeación de menús ~ elaboración de menús, creación de menús ; creación de platos, diseño de menú, nuevas recetas, creación de recetas, desarrollo de recetas
- Dejaba la cocina lista | Limpieza de cocina y equipos | higiene en cocina ~ $aseo, limpieza de cocina, limpieza de equipos=limpieza de cocina y equipos ; aseo de cocina, limpieza de utensilios, limpieza y desinfección, higiene de cocina, cocina limpia, cocina ordenada, cocina en orden
- Lavaba la loza | Lavado de loza | lavado de loza ~ lavado de platos ; loza, steward, lavaplatos, lavado de menaje, menaje, lavado de ollas, lavado de utensilios
c Manipulación de alimentos, Cocina, Panadería, Pastelería, Buenas prácticas de manufactura (BPM)
s Horno industrial, Freidora, Plancha y parrilla
# Vendí en un local | ventas en punto de venta | Vendedora, Vendedor, Asesora comercial, Asesor comercial, Impulsadora | almacen tienda ropa celulares comercio supermercado mostrador mercaderista surtidor empleada empleado dependiente promotora
v “Solo estoy mirando”. Y terminaba comprando.
- Atendía al que entrara | Atención a clientes en punto de venta | atención a clientes ~ $cliente, atención en punto de venta ; atención personalizada, venta de mostrador, atención de mostrador
- Les ayudaba a escoger | Asesoría a clientes sobre producto | asesoría a clientes ~ asesoría comercial=asesoría a clientes, asesoría a clientes ; asesoría personalizada, asesoría de producto, conocimiento del producto, venta asistida, asesoría en ventas
- Convencía al que estaba dudando | Cierre de ventas | cierre de ventas ~ experiencia en ventas=ventas, venta de productos, manejo de objeciones ; técnicas de venta, cierre de negocios, habilidades comerciales, habilidad comercial, gestión comercial, labor comercial, vendedor de almacén
- Cumplía la meta del mes | Cumplimiento de la meta mensual de ventas | cumplimiento de metas ~ $metas ; cuotas de venta, presupuesto de ventas
- Organizaba la vitrina | Exhibición de producto y vitrinas | exhibición de producto ~ exhibición de mercancía, exhibición de productos, organización de mercancía=exhibición y organización de mercancía ; vitrinismo, vitrinas, merchandising, exhibiciones, planograma, organización del punto de venta, imagen del punto
- Surtía y ponía precios | Surtido de mercancía y marcación de precios | surtido de mercancía ~ surtido de productos, marcación de precios, etiquetado de precios=marcación de precios, reposición de mercancía=surtido de mercancía ; surtido, góndolas, reposición de productos, rotación de mercancía, rotación de productos, mercaderista, cambio de precios
- Contaba la mercancía | Conteo e inventario de mercancía | control de inventario ~ $inventario ; conteo de mercancía, conteos, contar mercancía, contar productos
- Hacía cambios y garantías | Trámite de cambios y garantías | manejo de garantías ~ cambios y devoluciones=cambios y garantías, devoluciones=cambios y garantías ; garantías de productos
- Cobraba y facturaba | Facturación y cobro | facturación ~ $caja, facturación ; cobro a clientes, elaboración de facturas
- Les avisaba a los clientes por WhatsApp | Seguimiento a clientes por mensajes | seguimiento a clientes ~ ; atención por WhatsApp, posventa, postventa, relación con clientes, relacionamiento con clientes, contacto con clientes, base de clientes
c Servicio al cliente, Técnicas de ventas, Exhibición y vitrinismo, Excel
s Datáfono, Caja registradora, Sistema de facturación, Excel
# Vendí por mi cuenta | ventas independientes | Vendedora independiente, Vendedor independiente, Emprendedora, Emprendedor, Comerciante | catalogo whatsapp revista negocio propio emprendimiento rebusque tienda tendera tendero ambulante calle puesto plaza
v Gerencia, ventas, bodega y domicilios: todo eso eras tú.
- Mandaba fotos y precios | Envío de catálogo y precios a clientes | venta por canales digitales ~ experiencia en ventas=ventas ; ventas digitales, ventas en línea, ventas online, ventas virtuales, ventas por redes, ventas por WhatsApp, canales digitales, catálogo, ecommerce, comercio electrónico
- Les escribía a los que no volvían | Seguimiento a clientes para nuevas compras | seguimiento a clientes ~ recuperación de clientes ; reactivación de clientes, fidelización, retención de clientes, recompra
- Perseguía a los que me debían | Cobro y recuperación de cartera | recuperación de cartera ~ $cartera
- Conseguía más barato para revender | Compra de mercancía y negociación con proveedores | negociación ~ negociación con proveedores, compra de mercancía ; manejo de proveedores, relación con proveedores, gestión de compras, búsqueda de proveedores, habilidades de negociación
- Empacaba y mandaba los pedidos | Preparación y despacho de pedidos | despacho de pedidos ~ $despacho, empaque de pedidos, alistamiento de pedidos ; empaque, envío de pedidos, envío de mercancía, envío de paquetes, preparación de pedidos
- Anotaba las cuentas en un cuaderno | Registro de ventas y gastos | registro de cuentas ~ registro de ventas, registro de gastos ; ingresos y egresos, control de gastos, contabilidad básica
- Vendía en ferias o en la calle | Venta directa al público | venta directa ~ experiencia en ventas=ventas, venta directa ; ventas externas, ventas en calle, ventas en frío, ventas puerta a puerta, visita a tiendas, TAT, ventas de campo, ferias, asesor externo, vendedor externo
- Hacía yo lo que vendía | Elaboración propia de los productos | producción propia ~ elaboración de productos ; producción artesanal, productos artesanales, elaboración artesanal, manualidades, fabricación de productos
c Emprendimiento, Ventas, Marketing digital, Contabilidad básica
s WhatsApp Business, Instagram y Facebook, Pagos digitales, Excel
# Manejé una caja | manejo de caja | Cajera, Cajero, Auxiliar de caja | supermercado banco peaje recaudo taquillera taquillero islera islero estacion de servicio gasolina bomba ventanilla
v “¿No tiene más sencillo?”, unas cien veces al día.
- Cobraba rápido | Registro y cobro de productos | registro y cobro ~ $caja, registro de productos ; cobro a clientes, recepción de pagos, medios de pago, cajero, cajera
- Cuadraba al final del día | Cuadre de caja al cierre del turno | cuadre de caja ~ $cuadre ; cuadre diario
- Revisaba que los billetes fueran buenos | Verificación de billetes | verificación de dinero ~ ; billetes, autenticidad de billetes
- Consignaba la plata | Consignaciones y entrega de dinero | manejo de valores ~ consignaciones, manejo de valores, manejo de dinero ; manejo de efectivo, remesas, custodia de dinero, custodia de valores
- Atendía filas largas | Atención al público en horas de alta demanda | atención en horas pico ~ $cliente ; horas pico, alto flujo, alta afluencia
- Recibía pagos de servicios o giros | Recaudo de pagos de servicios o giros | recaudo ~ recaudo de pagos ; recaudo, corresponsal bancario, giros, pago de servicios públicos
- Calmaba al que llegaba bravo | Manejo de reclamos en caja | solución de reclamos ~ $reclamos
- Hacía facturas | Facturación | facturación ~ facturación, elaboración de facturas
c Servicio al cliente, Manejo de caja, Excel
s Datáfono, Caja registradora, Sistema POS, Excel
# Hice domicilios | domicilios y mensajería | Domiciliaria, Domiciliario, Mensajera, Mensajero | moto rappi didi bicicleta reparto repartidora repartidor motorizado encomiendas courier patinador
v “Es la casa de la reja blanca”. Y llegabas.
- Me sabía todas las direcciones | Conocimiento de direcciones y rutas de la ciudad | conocimiento de rutas ~ conocimiento de la ciudad, conocimiento de direcciones, manejo de direcciones, nomenclatura=conocimiento de direcciones (nomenclatura) ; conocer la ciudad, manejo de rutas, conocimiento de zonas, conocimiento de barrios
- Hacía muchas entregas | Entrega de [varios/hasta {n}] pedidos al día | cumplimiento en entregas | 25 ~ entrega de domicilios, entrega de pedidos, entrega a domicilio=entregas a domicilio ; mensajería, entrega de paquetes, entrega de productos, entrega de mercancía, reparto, repartidor, última milla, mensajero, domicilios en moto, domiciliario en moto, domiciliario con moto, requiere domiciliario, busca domiciliario, reparto de domicilios
- Respondía por la plata | Recaudo de pagos y entrega de cuentas | manejo de dinero ~ manejo de dinero, manejo de efectivo, recaudo de pagos, recaudo de dinero ; recaudo, cuadre de dinero, manejo de valores
- Hacía firmar el recibido | Registro de entregas con firma de recibido | registro de entregas ~ ; firma de recibido, planillas de entrega, soportes de entrega, guías de entrega, prueba de entrega, cumplidos de entrega, remisiones, documentos de entrega
- Daba la cara cuando algo llegaba mal | Solución de novedades con clientes y comercios | solución de problemas ~ ; novedades de entrega, novedades en ruta, solución de novedades, solución de inconvenientes
- Le hacía mantenimiento a la moto | Cuidado y mantenimiento básico del vehículo | mantenimiento de vehículo ~ mantenimiento de la moto ; mantenimiento del vehículo, cuidado del vehículo, mecánica básica
- Usaba Rappi, DiDi u otra app | Entregas por aplicaciones móviles | uso de aplicaciones de entrega ~ ; aplicaciones móviles, manejo de aplicaciones, manejo de apps, plataformas de domicilios, plataformas de entrega, Rappi, DiDi
- Hacía vueltas en bancos y oficinas | Diligencias bancarias y de oficina | diligencias externas ~ diligencias bancarias, trámites bancarios, diligencias externas ; diligencias, mensajería, mensajero, radicación de documentos, vueltas bancarias, consignaciones, entrega de documentos, entrega de correspondencia
- Nunca me accidenté | Conducción sin accidentes | conducción segura ~ $volante
c Seguridad vial, Manejo defensivo, Servicio al cliente, Mecánica básica de motos
s Waze y Google Maps, Aplicaciones de entrega, Pagos digitales
# Manejé carro, bus o camión | conducción | Conductora, Conductor, Taxista, Conductor de bus, Conductor de camión | taxi uber chofer transporte tractomula escolar camionero camioneta buseta microbus volqueta furgon particular ambulancia
v En hora pico y sin perder la paciencia. Casi siempre.
- Transportaba pasajeros | Transporte de pasajeros | transporte de pasajeros ~ traslado de pasajeros ; transporte de personal, transporte de personas, traslado de personal, transporte escolar, transporte especial, transporte público, vehículo de servicio público, conductor de servicio público, conductor de bus, conductor de buseta, conductor de taxi, conductor particular
- Cobraba los pasajes | Cobro de pasajes | manejo de dinero ~ manejo de dinero, manejo de efectivo ; recaudo de pasajes, recaudo
- Llevaba carga | Transporte y entrega de carga | transporte de carga ~ transporte de mercancía, entrega de mercancía ; distribución de mercancía, reparto de mercancía, conductor de camión, conductor de carga, conductor repartidor, conductor de distribución, acarreos, mudanzas, trasteos, reparto
- Viajaba de una ciudad a otra | Viajes por carretera entre ciudades | manejo en carretera ~ ; carretera, viajes nacionales, rutas nacionales, viajes intermunicipales, intermunicipal
- Revisaba el carro antes de salir | Revisión del vehículo antes de cada viaje | revisión del vehículo ~ inspección del vehículo, preoperacional=revisión preoperacional del vehículo ; chequeo del vehículo, estado del vehículo, verificar vehículo
- Llenaba las planillas | Diligenciamiento de planillas y documentos de viaje | control de documentos ~ diligenciamiento de planillas, diligenciamiento de formatos=diligenciamiento de planillas ; planillas, manifiestos, documentación del vehículo, documentos del vehículo, documentos de transporte, remisiones, guías de transporte
- Cargaba y descargaba | Cargue y descargue de mercancía | cargue y descargue ~ cargue y descargue, cargue de mercancía ; descargue de mercancía
- Nunca me accidenté | Conducción sin accidentes | conducción segura ~ $volante
- Cuidaba la gasolina | Control del consumo de combustible | control de gastos del vehículo ~ control de combustible ; consumo de combustible, rendimiento de combustible, gasto de combustible, tanqueo
c Manejo defensivo, Seguridad vial, Primeros auxilios, Transporte de mercancías peligrosas
s Waze y Google Maps, GPS
# Trabajé en bodega | bodega y logística | Auxiliar de bodega, Auxiliar de logística, Almacenista, Operaria de bodega, Operario de bodega | inventario despacho alistamiento picking centro de distribucion ayudante bodeguera bodeguero cargue descargue cotero montacarguista empacadora empacador
v Si algo se perdía, te preguntaban a ti.
- Recibía la mercancía | Recepción de mercancía | recepción de mercancía ~ recepción de productos=recepción de mercancía, recepción de materiales=recepción de mercancía ; recepción de materia prima, recepción (y almacenamiento), recepción (y despacho), recibo (y despacho), recibo y entrega de mercancía
- Revisaba que llegara completa | Verificación de mercancía recibida | verificación de mercancía ~ revisión de mercancía, verificación de mercancía ; verificación de pedidos, verificación de productos, inspección de mercancía, verificación de cantidades, chequeo de mercancía, verificación de facturas, reporte de faltantes, reporte de anomalías, reporte de averías, reporte de inconsistencias, estado de la mercancía, verificación de referencias, (conteo y) verificación
- Armaba los pedidos | Alistamiento de pedidos | alistamiento de pedidos ~ preparación de pedidos, alistamiento de mercancía, separación de pedidos, picking=alistamiento de pedidos (picking) ; armado de pedidos, alistamiento, separación de mercancía, alistamiento de productos
- Contaba lo que había | Conteo e inventario de existencias | control de inventario ~ $inventario ; conteos cíclicos, conteo de mercancía, conteos, conteo físico, control de existencias, entradas y salidas de mercancía, entradas y salidas de productos, entradas y salidas de inventario, entradas y salidas de materiales, entrada y salida de mercancía, entrada y salida de productos, existencia de productos, control de stock, stock
- Cargaba y descargaba camiones | Cargue y descargue de camiones | cargue y descargue ~ cargue y descargue de mercancía=cargue y descargue, descargue de mercancía ; descargue de vehículos, cargue de vehículos, cargue de mercancía, manipulación de carga, levantamiento de cargas
- Manejaba el montacargas | Operación de montacargas | operación de montacargas ~ ; montacargas, montacarguista
- Etiquetaba y empacaba | Etiquetado y empaque de productos | empaque ~ $empaque
- Despachaba con guías | Despacho de mercancía y manejo de guías | despachos ~ $despacho ; despachos, manejo de guías, elaboración de guías, generación de guías, remisiones, coordinación con transportadoras
- Sabía dónde estaba cada cosa | Ubicación y organización de mercancía | organización de bodega ~ organización de mercancía, almacenamiento de mercancía, ubicación de mercancía ; almacenamiento de productos, almacenamiento de materiales, organización de productos, ubicación de productos, acomodar mercancía, orden de bodega
c Logística, Montacargas, Trabajo en alturas, Seguridad y salud en el trabajo (50 horas), Excel
s Lector de código de barras, Montacargas, Estibador, Excel, SAP
# Trabajé en una fábrica | producción industrial | Operaria de producción, Operario de producción, Operaria de empaque, Operario de empaque, Auxiliar de producción | planta industria maquila linea ensamble ensambladora ensamblador empacadora empacador envasado maquinaria manufactura alimentos plasticos
v Algo que pasó por tus manos está en la casa de alguien.
- Manejaba una máquina | Operación de máquina de producción | operación de máquinas ~ manejo de máquinas ; operador de máquina, maquinaria industrial, operación de equipos, máquinas industriales, inyectora, extrusora, troqueladora
- Ensamblaba piezas | Ensamble de piezas | ensamble de piezas ~ ; ensamble, armado de piezas, armado de productos, montaje de piezas
- Empacaba y etiquetaba | Empaque y etiquetado de productos | empaque ~ $empaque
- Sacaba lo que salía malo | Separación de productos defectuosos | control de calidad ~ inspección de productos=separación de productos defectuosos ; calidad del producto, inspección de calidad, revisión de producto, producto no conforme, productos defectuosos, estándares de calidad, verificación de calidad, parámetros de calidad, calidad de piezas, calidad de prendas, revisión de calidad, calidad de productos, separación de producto no conforme
- Cumplía la meta del turno | Cumplimiento de la meta de producción del turno | cumplimiento de metas ~ cumplimiento de metas, metas de producción=cumplimiento de la meta de producción ; metas, estándares de producción, indicadores de producción, producción por turno
- Anotaba lo que se producía | Registro de producción | registro de producción ~ ; reporte de producción, planillas de producción, formatos de producción, diligenciamiento de formatos, diligenciamiento de registros, diligenciamiento de planillas
- Avisaba cuando la máquina fallaba | Reporte de fallas de máquinas | reporte de fallas ~ ; reporte de novedades, reporte de anomalías, reporte de daños, fallas de máquinas, novedades de máquinas, reporte de averías, reporte de daños, reporte de fallas, novedades del turno
- Limpiaba la máquina y el puesto | Limpieza de máquina y puesto de trabajo | orden y limpieza ~ $aseo, limpieza de máquinas ; limpieza de equipos, aseo de máquinas, limpieza y desinfección, aseo de equipos
- Rotaba de turno | Trabajo en turnos rotativos | experiencia en turnos rotativos ~ ; turnos rotativos, rotación de turnos, trabajo por turnos
c Buenas prácticas de manufactura (BPM), Seguridad y salud en el trabajo (50 horas), Montacargas, Excel
s Selladora, Etiquetadora, Banda transportadora, Montacargas
# Hice aseo | aseo y servicios generales | Auxiliar de servicios generales, Trabajadora doméstica, Trabajador doméstico, Operaria de aseo, Operario de aseo, Camarera de hotel, Camarero de hotel | limpieza casa hotel oficios varios cafeteria aseadora aseador empleada domestica empleada del servicio mucama por dias lavanderia oficina
v Se nota cuando no se hace. Por eso hay que decirlo.
- Dejaba impecable la casa o la oficina | Limpieza general del lugar | limpieza general ~ aseo general, aseo y limpieza, orden y aseo, limpieza de áreas, limpieza de instalaciones ; labores de aseo, servicio de aseo, aseo de oficinas, aseo del hogar, oficios del hogar, labores del hogar, oficios domésticos, zonas comunes, barrer, trapear, aseo de instalaciones, aseo de áreas, aseo de apartamentos, aseo de casa, servicios generales, empleada doméstica, empleada de servicio, servicio doméstico, limpieza
- Lavaba y desinfectaba baños | Lavado y desinfección de baños | desinfección de baños ~ limpieza de baños, limpieza y desinfección=limpieza y desinfección de baños, desinfección de áreas=limpieza y desinfección de baños ; aseo de baños, desinfección, unidades sanitarias, baterías sanitarias, baños
- Arreglaba habitaciones | Arreglo de [/hasta {n} ]habitaciones por turno | arreglo de habitaciones | 12 ~ limpieza de habitaciones, tendido de camas, aseo de habitaciones ; habitaciones, cambio de sábanas, cambio de lencería, lencería, housekeeping, camarera, camarero, camarería
- Lavaba y planchaba | Lavado y planchado de ropa | lavado y planchado ~ lavado de ropa, planchado de ropa ; lavandería, planchado
- Cocinaba donde trabajaba | Preparación de alimentos | preparación de alimentos ~ preparación de alimentos, preparación de comidas ; preparación de almuerzos, preparación de desayunos, saber cocinar, sepa cocinar, cocina básica, cocina casera, elaboración de alimentos
- Sabía qué producto va con qué | Manejo de productos de limpieza | manejo de productos de limpieza ~ manejo de productos de aseo ; productos químicos, manejo de químicos, productos de limpieza, productos de aseo, químicos, insumos de aseo
- Servía tintos y atendía reuniones | Servicio de cafetería | servicio de cafetería ~ atención de reuniones ; tintos, cafetería, servicio de café, preparación de café, refrigerios, servicio de bebidas
- Avisaba qué se estaba acabando | Control de insumos de aseo | control de insumos ~ ; inventario de insumos, pedido de insumos, solicitud de insumos, inventario de implementos, solicitud de implementos, control de implementos
- Me dejaban las llaves | Manejo de llaves del lugar | manejo de confianza ~ ; manejo y confianza, persona de confianza, custodia de llaves
c Limpieza y desinfección, Manipulación de alimentos, Manejo de residuos, Seguridad y salud en el trabajo (50 horas)
s Aspiradora industrial, Brilladora
# Cuidé a un familiar o adulto mayor | cuidado de personas | Cuidado de un familiar, Cuidadora de personas mayores, Cuidador de personas mayores, Cuidadora, Cuidador | abuelo abuela enfermo discapacidad mama papa cuidadora acompañante anciano adulto mayor hogar geriatrico
v Sin horario y sin domingos. Claro que es experiencia.
- Le daba las pastillas a la hora | Control de horarios de medicamentos | manejo de horarios ~ medicamentos=control de horarios de medicamentos, suministro de medicación=control de horarios de medicamentos
- Peleaba con la EPS | Gestión de citas y autorizaciones ante la EPS | gestión de trámites ~ gestión de citas=gestión de citas médicas, trámites ante la EPS, autorizaciones médicas=gestión de autorizaciones médicas ; solicitud de citas, trámites de salud, trámites médicos
- Iba con esa persona a todas las citas | Acompañamiento a citas médicas | acompañamiento en salud ~ citas médicas=acompañamiento a citas médicas, acompañamiento médico=acompañamiento a citas médicas ; controles médicos, acompañamiento a controles, acompañamiento a citas
- Le cocinaba lo que podía comer | Preparación de comidas según la dieta de la persona | preparación de alimentos ~ preparación de alimentos, preparación de comidas ; dietas, preparación de almuerzos, saber cocinar, sepa cocinar, elaboración de alimentos
- Le ayudaba a bañarse y a moverse | Apoyo en higiene y movilidad | cuidado personal ~ aseo personal=apoyo en aseo personal, higiene personal=apoyo en higiene personal, higiene y confort=apoyo en higiene y movilidad ; baño del paciente, baño del adulto, ayuda en el baño, asistencia en el baño, ayuda en desplazamientos, desplazamientos del paciente, traslados, movilización, movilidad, traslado del paciente, cambio de pañal, cambios de posición, actividades básicas, cuidado de adulto, cuidado de persona mayor, cuidado de ancianos, cuidado de enfermos, cuidado de paciente
- Le hacía compañía y le daba ánimo | Compañía y apoyo emocional | apoyo emocional ~ ; acompañamiento de adulto, acompañamiento al paciente, compañía al adulto, compañía al paciente, hacer compañía, cuidado de adulto, cuidado de persona mayor, cuidado de ancianos
- Anotaba todo para contarle al médico | Registro de novedades para informar al médico | registro de novedades ~ registro de novedades ; reporte de novedades, reporte a familiares, informar novedades, informe a la familia
- Le tomaba la presión | Toma de presión arterial | toma de presión arterial ~ signos vitales=toma de presión arterial, tensión arterial=toma de presión arterial ; presión arterial, tensiómetro, toma de tensión, control de tensión, toma de presión, control de presión, oxigenación, glucometría, toma de glucosa
- Le medía el azúcar | Medición de glucosa | medición de glucosa ~ glucometría=medición de glucosa ; glucómetro, glucosa, glicemia
- Pasaba la noche pendiente | Acompañamiento nocturno | acompañamiento nocturno ~ ; turno nocturno, turnos de noche, cuidado nocturno, horario nocturno
c Primeros auxilios, Cuidado del adulto mayor, Auxiliar de enfermería, Soporte vital básico
s Tensiómetro, Glucómetro
# Cuidé niños | cuidado de niños | Niñera, Niñero, Auxiliar de primera infancia, Madre comunitaria | jardin infantil guarderia hogar bebes maestra jardinera monitora ruta escolar preescolar institutriz
v Negociar con alguien de tres años también es negociar.
- Los llevaba y los recogía del colegio | Acompañamiento de niños al colegio | acompañamiento de niños ~ ; llevar al colegio, recoger del colegio, ruta escolar, acompañamiento al colegio, acompañante de ruta, monitora de ruta, monitor de ruta
- Les ayudaba con las tareas | Apoyo en tareas escolares | apoyo escolar ~ tareas escolares=apoyo en tareas escolares, acompañamiento en tareas=apoyo en tareas escolares ; ayuda con tareas, refuerzo escolar, acompañamiento escolar, acompañamiento académico, asesoría de tareas, dirección de tareas, ayudar en las tareas, apoyo en tareas, acompañamiento en tareas, supervisión de tareas
- Me inventaba juegos | Planeación de juegos y actividades | actividades para niños ~ actividades lúdicas, actividades recreativas ; juegos, recreación, recreacionista, ludoteca, lúdicas
- Cuidaba varios a la vez | Cuidado de [varios/hasta {n}] niños a la vez | cuidado de varios niños | 4 ~ cuidado de niños ; cuidado infantil, cuidado de menores, manejo de niños, niñera, niñeras
- Cuidaba bebés | Cuidado de bebés | cuidado de bebés ~ ; cuidado de niños, cuidado infantil, primera infancia, recién nacidos, sala cuna, maternal, bebés, niñera
- Les daba de comer | Alimentación de niños | alimentación de niños ~ ; suministro de alimentos, teteros, biberón, alimentar niños, darles los alimentos, dar alimentos, dar comidas, alimentación de niños, alimentación de menores
- Les enseñaba a bañarse y a comer solos | Formación de hábitos de higiene y alimentación | formación de hábitos ~ hábitos de higiene=formación de hábitos de higiene, hábitos de aseo=formación de hábitos de higiene ; hábitos, aseo de los niños, higiene de los niños, rutinas de aseo
- Les contaba a los papás cómo les fue | Informe a los padres | comunicación con padres ~ ; atención a padres, informe a los padres, reporte a padres, padres de familia
- Sabía qué hacer si se caían | Atención de accidentes menores | atención de accidentes menores ~ primeros auxilios=atención de accidentes menores
c Primera infancia, Primeros auxilios, Manipulación de alimentos, Recreación
# Trabajé en construcción | construcción | Ayudante de construcción, Oficial de construcción, Albañil, Maestro de obra, Maestra de obra, Pintor de construcción, Pintora de construcción | obra estuco enchape drywall obrero mampostero enchapador estucador yesero
v Hay gente viviendo en algo que tú levantaste.
- Hacía mezcla y pegaba ladrillo | Preparación de mezclas y mampostería | mampostería ~ ; mampostería, pega de ladrillo, pega de bloque, muros, mezclas, albañilería, albañil, albañiles, oficial de construcción, ladrillo
- Cargaba material y sacaba escombros | Cargue de materiales y retiro de escombros | cargue de materiales ~ ; escombros, acarreo de materiales, transporte de materiales, cargue y descargue, traslado de materiales, ayudante de obra, ayudante de construcción, ayudante raso
- Fundía planchas y columnas | Vaciado de concreto en placas y columnas | vaciado de concreto ~ ; concreto, fundida de placas, fundida de concreto, fundida de columnas, vaciado de placas, hormigón, columnas, vigas
- Entendía los planos | Lectura básica de planos | lectura de planos ~ interpretación de planos ; manejo de planos, planos arquitectónicos, planos estructurales, leer planos
- Decía cuánto material faltaba | Cálculo de materiales para la obra | cálculo de materiales ~ cantidades de obra=cálculo de materiales ; cuantificación de materiales, solicitud de materiales, control de materiales, pedido de materiales, requerimiento de materiales
- Tenía ayudantes a cargo | Coordinación de[/ {n}] ayudantes | coordinación de personal | 3 ~ $equipo ; cuadrilla, cuadrillas, coordinación de obreros
- Pintaba | Pintura de obra | pintura ~ ; pintura, pintor, pintores
- Estucaba | Aplicación de estuco | estuco ~ ; estuco, estucador
- Pegaba baldosa | Enchape de pisos y paredes | enchape ~ ; enchape, enchapador, baldosa, cerámica, porcelanato, pega de piso, instalación de pisos
- Usaba casco, arnés y todo | Cumplimiento de normas de seguridad en obra | seguridad en obra ~ elementos de protección=uso de elementos de protección personal, EPP=uso de elementos de protección personal, normas de seguridad=cumplimiento de normas de seguridad ; seguridad industrial, trabajo seguro
- Dejaba todo limpio al entregar | Aseo y entrega final de obra | entrega de obra ~ orden y aseo, aseo de obra, limpieza de obra ; aseo y limpieza
c Trabajo en alturas, Seguridad y salud en el trabajo (50 horas), Construcción en seco, Lectura de planos
s Taladro y pulidora, Mezcladora, Andamios
# Arreglé uñas o cabello | belleza | Manicurista, Estilista, Barbero, Barbera, Peluquera, Peluquero | peluqueria barberia salon spa cejas pestañas maquillaje manicure pedicure cepillado estetica cosmetologa peinado maquilladora
v Te contaban la vida entera y no te temblaba la mano.
- Arreglaba manos y pies | Manicura y pedicura | manicura y pedicura ~ manicure=manicure y pedicure, pedicure=manicure y pedicure ; manicurista, uñas, manos y pies
- Hacía uñas semipermanentes | Manicura semipermanente | manicura semipermanente ~ semipermanente=uñas semipermanentes ; semi permanente, esmaltado
- Hacía uñas acrílicas | Uñas acrílicas | uñas acrílicas ~ acrílico=uñas acrílicas
- Cortaba el pelo | Corte de cabello | corte de cabello ~ corte de pelo ; estilista, estilistas, peluquera, peluquero, barbero, corte de dama, corte de caballero, corte de hombre
- Arreglaba barbas | Arreglo de barba | arreglo de barba ~ ; barbero, perfilado de barba, diseño de barba, (corte y) barba, (cabello y) barba, corte de barba
- Hacía cepillados y peinados | Cepillado y peinado | peinado ~ cepillado=cepillado y peinado, peinados=cepillado y peinado ; blower
- Tinturaba | Aplicación de color en cabello | color de cabello ~ tintura=aplicación de color en cabello, tintes=aplicación de color en cabello, colorimetría=aplicación de color en cabello ; color de cabello, coloración de cabello, balayage, mechas, decoloración, colorista, cambios de color
- Maquillaba | Maquillaje | maquillaje ~ ; maquillaje, maquilladora
- Hacía cejas | Diseño de cejas | diseño de cejas ~ ; cejas
- La gente volvía conmigo | Fidelización de clientela propia | fidelización de clientes ~ clientela propia ; clientes propios, cartera de clientes, base de clientes, fidelización
- Tenía la agenda llena | Programación de citas y manejo de agenda | manejo de agenda ~ agendamiento de citas ; agendamiento, asignación de citas, agenda de clientes
- Desinfectaba todo entre cliente y cliente | Limpieza y desinfección de herramientas | bioseguridad ~ limpieza y desinfección=limpieza y desinfección de herramientas, esterilización=limpieza y desinfección de herramientas ; bioseguridad, normas de higiene, desinfección
- Compraba mis materiales | Compra de insumos | compra de insumos ~ compra de materiales ; pedido de insumos, control de insumos
- Subía mis trabajos a Instagram | Promoción del servicio en redes sociales | promoción en redes ~ ; redes sociales, contenido para redes, creación de contenido, promoción de servicios
c Bioseguridad, Manicura y pedicura, Barbería, Colorimetría, Maquillaje
s Esterilizador, Lámpara UV, Máquina de corte
# Ayudé en una oficina | apoyo administrativo | Auxiliar administrativa, Auxiliar administrativo, Recepcionista, Secretaria, Secretario | asistente archivo recepcion oficinista digitadora digitador consultorio radicacion
v La impresora solo te hacía caso a ti.
- Contestaba el teléfono | Atención telefónica | atención telefónica ~ atención de llamadas ; contestar llamadas, contestar teléfono, conmutador, PBX, llamadas, recepción de llamadas
- Recibía a la gente | Recepción de visitantes | recepción ~ $cliente, atención a visitantes ; recepcionista, labores de recepción, atención al usuario, atención en recepción, ingreso de visitantes, atención personal
- Recibía y repartía la correspondencia | Recepción y entrega de correspondencia | manejo de correspondencia ~ ; correspondencia, recepción de documentos, radicación, entrega de documentos
- Hacía los Excel | Registro y actualización de datos en Excel | manejo de Excel ~ digitación de datos, actualización de datos, registro de datos ; digitación, digitadora, bases de datos, ingreso de datos, ingreso de información, actualización de información, registro de información, hojas de cálculo, Excel
- Sabía dónde estaba todo | Organización del archivo | organización de archivo ~ manejo de archivo, archivo de documentos=organización del archivo, organización de documentos ; archivo físico, archivo digital, gestión documental, gestión de archivo, archivo (y correspondencia), custodia de documentos, expedientes
- Redactaba cartas y correos | Redacción de cartas y correos | redacción ~ redacción de documentos=redacción de cartas y correos, elaboración de cartas ; redacción, elaboración de documentos, elaboración de oficios, elaboración de actas, redacción de comunicados, ortografía
- Le manejaba la agenda al jefe | Manejo de agenda y reuniones | manejo de agenda ~ coordinación de reuniones, programación de reuniones ; agenda, agendamiento, asistente de gerencia, apoyo a gerencia
- Hacía las vueltas | Trámites bancarios y ante entidades | gestión de trámites ~ trámites bancarios, diligencias bancarias ; diligencias, trámites, mensajería, consignaciones
- Perseguía facturas | Seguimiento de facturas y pagos | seguimiento de pagos ~ seguimiento de facturas ; seguimiento a proveedores, cuentas por cobrar, gestión de cobro, radicación de facturas, control de facturas, facturas pendientes
c Excel, Gestión documental, Servicio al cliente, Redacción y ortografía
s Excel, Word, PowerPoint, Correo y calendario
# Llevé cuentas | contabilidad | Auxiliar contable, Contadora, Contador, Auxiliar de nómina | facturacion nomina impuestos tesoreria cartera tesorera tesorero facturadora facturador asistente contable
v Faltaban 200 pesos y no te ibas hasta encontrarlos.
- Registraba facturas | Registro de facturas de compra y venta | registro contable ~ registro de facturas, causación de facturas=registro de facturas (causación), causación contable=registro de facturas (causación), causación de cuentas=registro de facturas (causación), causación de gastos=registro de facturas (causación) ; digitación de facturas, contabilización, comprobantes contables, comprobantes de egreso, soportes contables, auxiliar contable, facturas
- Cuadraba los bancos | Conciliaciones bancarias | conciliación bancaria ~ conciliación=conciliación bancaria ; movimientos bancarios, extractos bancarios
- Hacía la nómina | Liquidación de nómina | nómina ~ liquidación de nómina ; manejo de nómina, elaboración de nómina, procesos de nómina, apoyo en nómina, nómina electrónica, novedades de nómina, auxiliar de nómina, experiencia en nómina, conocimiento en nómina, (contabilidad y) nómina, (cartera y) nómina
- Ayudaba con los impuestos | Apoyo en declaraciones de impuestos | apoyo tributario ~ impuestos=apoyo en declaraciones de impuestos, declaración de renta=apoyo en declaraciones de impuestos ; retención en la fuente, IVA, exógena, medios magnéticos, tributario, tributaria
- Cobraba la cartera | Gestión de cartera | gestión de cartera ~ $cartera, manejo de cartera ; cartera morosa, cartera
- Les pagaba a los proveedores | Pagos a proveedores | pagos a proveedores ~ cuentas por pagar ; programación de pagos, transferencias bancarias, egresos, manejo de proveedores
- Manejaba la caja menor | Manejo de caja menor | manejo de caja menor ~ caja menor=manejo de caja menor ; reembolsos, legalización de gastos, anticipos
- Sacaba los informes del mes | Elaboración de informes mensuales | informes ~ elaboración de informes, informes contables ; presentación de informes, elaboración de reportes, estados financieros, informes financieros, informes mensuales, cierre contable, informes de gestión, informes a gerencia, informes para gerencia, entrega de informes, preparación de informes, informes de ventas
- Hacía la factura electrónica | Facturación electrónica | facturación electrónica ~ ; facturación, facturadora, notas crédito
c Contabilidad, Nómina, Facturación electrónica, Impuestos, NIIF, Excel
s Siigo, World Office, Alegra, SAP, Excel
# Contesté llamadas | servicio al cliente por teléfono | Agente de call center, Asesora de servicio al cliente, Asesor de servicio al cliente, Televendedora, Televendedor | call center bpo chat soporte telemercadeo cobranza contact center teleoperadora teleoperador operadora cobranzas linea televentas
v “No me cuelgue”. Y no colgabas.
- Contestaba llamada tras llamada | Atención de [llamadas entrantes/hasta {n} llamadas al día] | atención telefónica | 60 ~ $cliente, atención de llamadas, llamadas entrantes=atención de llamadas entrantes ; call center, contact center, inbound, BPO, llamadas, asesor telefónico, línea de atención
- Resolvía a la primera | Solución de casos en el primer contacto | solución en el primer contacto ~ solución de problemas=solución de casos, solución de inquietudes, solución de solicitudes=solución de casos ; solución de requerimientos, respuesta a solicitudes, solución de dudas, soporte a usuarios, soporte al cliente, primer contacto
- Aguantaba gritos sin perder la calma | Manejo de clientes difíciles | manejo de clientes difíciles ~ $reclamos ; tolerancia a la frustración, inteligencia emocional, control emocional
- Vendía por teléfono | Ventas por teléfono | ventas telefónicas ~ experiencia en ventas=ventas por teléfono, televentas=ventas por teléfono, telemercadeo=ventas por teléfono ; ventas call center, manejo de objeciones, cierre de ventas, campaña de ventas, venta de servicios
- Respondía chats y correos | Atención por chat y correo | atención por chat ~ ; chat, canales digitales, canales virtuales, atención por WhatsApp, omnicanal, multicanal, respuesta de correos, canales escritos, atención por correo
- Registraba cada caso | Registro de casos en el sistema | registro de casos ~ tipificación=registro de casos (tipificación) ; registro de información, registro de llamadas, CRM, registro en el sistema, documentación de casos, actualización de datos, bases de datos, registro de solicitudes
- Cumplía los indicadores que pedían | Cumplimiento de los indicadores exigidos | cumplimiento de indicadores ~ cumplimiento de metas=cumplimiento de metas e indicadores ; indicadores, KPI, KPIs, metas, métricas, nivel de servicio
- Cobraba deudas | Gestión de cobro telefónico | cobranza ~ $cartera, gestión de cobro ; negociación de deudas, acuerdos de pago, cartera castigada
- Atendía en inglés | Atención a clientes en inglés | atención en inglés ~ ; bilingüe, inglés, english
c Servicio al cliente, Inglés, Ventas, Excel
s CRM, Excel, Telefonía por computador
# Vigilé | vigilancia y seguridad | Guarda de seguridad, Vigilante, Portera, Portero, Supervisor de vigilancia, Supervisora de vigilancia | celador porteria conjunto escolta celadora guardia guardaespaldas conserje edificio
v A las 3 de la mañana alguien tenía que estar despierto.
- Controlaba quién entraba | Control de ingreso y salida de personas | control de acceso ~ control de ingreso=control de ingreso y salida de personas, control de visitantes, registro de visitantes ; ingreso y salida de personas, ingreso y salida de personal, ingreso y salida de visitantes, ingreso y salida de peatones, entrada y salida de personas, entrada y salida de personal, entrada y salida de visitantes, ingreso de personal, ingreso de visitantes, portería, requisas
- Anotaba los carros que entraban y salían | Registro de ingreso y salida de vehículos | registro de vehículos ~ control de vehículos=registro de vehículos ; ingreso de vehículos, salida de vehículos, parqueadero, parqueaderos
- Miraba las cámaras | Monitoreo de cámaras | monitoreo de cámaras ~ manejo de cámaras=monitoreo de cámaras, CCTV=monitoreo de cámaras (CCTV) ; circuito cerrado, cámaras, medios tecnológicos, videovigilancia
- Hacía rondas | Rondas de vigilancia | rondas de vigilancia ~ rondas=rondas de vigilancia ; recorridos, patrullaje
- Anotaba todo en la minuta | Registro de novedades en minuta | registro de novedades ~ minuta=registro de novedades en minuta, reporte de novedades=registro de novedades ; bitácora, libro de novedades, novedades
- Recibía paquetes y cartas | Recepción y entrega de correspondencia | manejo de correspondencia ~ recepción de paquetes ; correspondencia, paquetes
- Paraba peleas hablando | Manejo de conflictos mediante el diálogo | manejo de conflictos ~ solución de conflictos ; mediación de conflictos, convivencia, situaciones de conflicto
- Trabajaba de noche | Trabajo en turnos nocturnos | experiencia en turnos nocturnos ~ turnos nocturnos=trabajo en turnos nocturnos, turno de noche=trabajo en turnos nocturnos ; horario nocturno, jornada nocturna, trabajo nocturno
- Reaccionaba en emergencias | Atención de emergencias | atención de emergencias ~ manejo de emergencias=atención de emergencias ; emergencias
c Vigilancia y seguridad privada, Medios tecnológicos, Primeros auxilios, Manejo de extintores
s Cámaras (CCTV), Radio de comunicaciones, Control de acceso
# Cosí | confección | Operaria de confección, Operario de confección, Costurera, Costurero, Modista, Sastre, Patronista | costura ropa taller satelite maquina plana fileteadora bordadora cortadora confeccionista calzado cuero
v Una cremallera derecha no la pone cualquiera.
- Manejaba la máquina plana | Operación de máquina plana | máquina plana ~ manejo de máquina plana ; manejo de plana, experiencia en plana, operaria de plana, operaria de confección, máquinas de confección, máquina de coser, experiencia en confección, costura, costurera
- Manejaba la fileteadora | Operación de fileteadora | fileteadora ~ manejo de fileteadora ; fileteadora, overlock, operaria de confección, máquinas de confección, experiencia en confección, costura, costurera
- Cortaba la tela | Corte de tela | corte de tela ~ ; corte (y confección), corte de prendas, auxiliar de corte, tendido de tela, (trazo y) corte, corte textil, mesa de corte
- Pegaba botones y cremalleras | Pegado de botones y cremalleras | pegado de botones y cremalleras ~ ; botones, cremalleras, terminación de prendas, broches, marquillas
- Hacía los moldes | Elaboración de moldes y patrones | patronaje ~ ; patronaje, moldería, patronista, moldes, escalado
- Arreglaba ropa | Arreglos y ajustes de prendas | arreglos de ropa ~ arreglo de prendas=arreglos y ajustes de prendas ; arreglos de costura, reparación de prendas, dobladillos, sastre, modista, modistería
- Revisaba que saliera sin defectos | Control de calidad de prendas | control de calidad ~ revisión de prendas ; inspección de prendas, calidad de prendas, revisión de calidad, estándares de calidad, calidad del producto
- Cumplía la meta diaria | Cumplimiento de la meta diaria de producción | cumplimiento de metas ~ metas de producción=cumplimiento de la meta diaria de producción ; metas
- Cosía en la casa por encargo | Confección por encargo desde casa | confección por encargo ~ ; confección de prendas, modista, modistería, costura, costurera, confección a la medida, experiencia en confección
c Confección, Patronaje, Control de calidad
s Máquina plana, Fileteadora, Collarín
# Arreglé cosas | mantenimiento y reparaciones | Técnico de mantenimiento, Técnica de mantenimiento, Electricista, Plomero, Mecánico automotriz, Mecánico de motos | electricidad plomeria mecanica celulares computadores motos todero tecnica tecnico instalador refrigeracion aire acondicionado lavadoras electronica sistemas
v “Eso ya no tiene arreglo”. Y lo arreglabas.
- Arreglaba daños de luz | Reparación de instalaciones eléctricas | electricidad ~ reparaciones eléctricas, mantenimiento eléctrico=reparaciones eléctricas, $locativo ; electricidad, electricista, instalaciones eléctricas, redes eléctricas, sistema eléctrico, circuitos
- Instalaba tomas y lámparas | Instalación de tomas y lámparas | instalaciones eléctricas ~ instalación de lámparas, instalación de luminarias=instalación de lámparas ; luminarias, lámparas, interruptores, puntos eléctricos, electricista, redes eléctricas, cableado, cambio de bombillos, bombillos, bombillas, tomacorrientes, cambio de tomas, instalación de tomas
- Destapaba y arreglaba tuberías | Reparación de tuberías y desagües | plomería ~ $locativo ; plomería, plomero, tuberías, fugas, hidráulica, hidráulico, hidrosanitarias, hidrosanitario, desagües, desatascos, destape de cañerías, destaponamiento, reparación de grifos, cañerías, redes de agua
- Instalaba sanitarios y lavamanos | Instalación de sanitarios y lavamanos | instalaciones sanitarias ~ ; mantenimiento de sanitarios, grifería, lavamanos, aparatos sanitarios, hidrosanitarias, hidrosanitario, plomería, plomero, grifos, inodoros, duchas
- Arreglaba carros o motos | Reparación de vehículos | mecánica ~ ; mecánica automotriz, mecánica de motos, mecánica básica, mecánico de patio, reparación de motos, reparación de motocicletas, reparación de automóviles, mantenimiento de vehículos, mantenimiento de motos, mantenimiento automotriz, taller automotriz, mantenimiento mecánico
- Arreglaba celulares | Reparación de celulares | reparación de celulares ~ ; mantenimiento de celulares, técnico de celulares, servicio técnico, dispositivos móviles, equipos móviles
- Arreglaba computadores | Reparación de computadores | reparación de computadores ~ ; mantenimiento de computadores, equipos de cómputo, soporte técnico, servicio técnico, técnico en sistemas, formateo, instalación de software, impresoras, hardware
- Encontraba por qué no prendía | Diagnóstico de fallas | diagnóstico de fallas ~ detección de fallas, identificación de fallas ; diagnóstico, fallas, averías, mantenimiento correctivo
- Lo revisaba antes de que se dañara | Mantenimiento preventivo | mantenimiento preventivo ~ ; inspecciones preventivas, mantenimiento predictivo, plan de mantenimiento, rutinas de mantenimiento
- Daba el precio del arreglo | Cotización de arreglos | cotización ~ elaboración de cotizaciones=cotización de arreglos ; cotizaciones, elaboración de presupuestos
- Me llamaban de urgencia | Atención de urgencias de mantenimiento | atención de urgencias ~ emergencias=atención de urgencias de mantenimiento ;
c Electricidad, Trabajo en alturas, Mecánica, Refrigeración, Seguridad y salud en el trabajo (50 horas)
s Multímetro, Taladro y pulidora, Equipo de soldadura
# Manejé redes o publicidad | redes sociales y publicidad | Community manager, Diseñadora gráfica, Diseñador gráfico, Auxiliar de mercadeo, Creadora de contenido, Creador de contenido | marketing digital mercadeo pauta instagram tiktok publicista publicidad fotografia editora editor de video influencer
v “Hazlo viral”. Como si fuera un botón.
- Hacía los artes | Diseño de piezas para redes | diseño de piezas ~ piezas gráficas=diseño de piezas gráficas, piezas publicitarias=diseño de piezas publicitarias ; diseño gráfico, diseñadora gráfica, diseño de contenido, diseño publicitario, creación de piezas, piezas digitales, banners, material publicitario, redes sociales
- Grababa y editaba videos | Grabación y edición de video | edición de video ~ grabación de video ; producción audiovisual, contenido audiovisual, piezas audiovisuales, edición audiovisual, reels, videos, creación de contenido, redes sociales
- Escribía los textos | Redacción de textos para publicaciones | redacción ~ redacción de contenidos, copywriting=redacción de textos (copywriting), copy=redacción de textos (copy) ; redacción, copywriter, creación de contenido, generación de contenido, redes sociales
- Contestaba los mensajes | Atención a clientes por mensajes directos | atención por chat ~ atención por redes, $redes ; respuesta a mensajes, interacción con la comunidad, interacción con usuarios, interacción con seguidores, servicio al cliente, atención al cliente, mensajes
- Le metía plata a los anuncios | Manejo de pauta paga en redes sociales | manejo de pauta ~ pauta=manejo de pauta en redes sociales, Meta Ads=manejo de pauta en redes sociales, Facebook Ads=manejo de pauta en redes sociales ; campañas digitales, campañas publicitarias, campañas pagas, tráfico pago, publicidad digital, paid media, trafficker
- Miraba qué funcionaba | Análisis de resultados de las publicaciones | análisis de resultados ~ métricas=análisis de métricas ; análisis de resultados, analítica, KPI, KPIs, indicadores, elaboración de reportes, informes de resultados, estadísticas
- Tenía el calendario en la cabeza | Planeación del calendario de publicaciones | planeación de contenidos ~ $redes, parrilla de contenidos=planeación de contenidos (parrilla) ; calendario editorial, calendario de contenidos, cronograma de contenidos, cronograma de publicaciones, estrategia de contenido, programación de contenido, programación de publicaciones, grilla de contenidos, estrategia digital
- Llevaba la cuenta de los interesados | Registro de clientes potenciales | registro de clientes potenciales ~ leads=registro de clientes potenciales (leads) ; prospectos, CRM, bases de datos
c Marketing digital, Diseño gráfico, Fotografía, Inteligencia artificial
s Canva, CapCut, Photoshop, Meta Business Suite, Herramientas de inteligencia artificial
# Di clases | enseñanza | Docente, Profesora, Profesor, Tutora, Tutor, Instructora, Instructor | colegio tutorias refuerzo academia educacion maestra maestro educadora ingles primaria preescolar bachillerato musica
v Explicarlo cuatro veces, y a la quinta sonreír.
- Preparaba las clases | Planeación de clases | planeación de clases ~ preparación de clases ; planeación académica, planeación pedagógica, planeación curricular, plan de clase, dictar clases, docente, docentes, profesor, profesora, docencia
- Tenía el salón lleno | Clases a grupos de [/hasta {n} ]estudiantes | manejo de grupo | 35 ~ manejo de aula=manejo de grupo ; manejo de salón, control de grupo, manejo de estudiantes
- Explicaba hasta que entendieran | Refuerzo a estudiantes con dificultades | refuerzo académico ~ refuerzo escolar, acompañamiento a estudiantes=refuerzo a estudiantes ; tutorías, tutor, tutora, asesoría académica, acompañamiento académico, apoyo académico, clases de nivelación, dificultades de aprendizaje
- Hacía y calificaba exámenes | Diseño y calificación de evaluaciones | evaluación ~ evaluación de estudiantes=diseño y calificación de evaluaciones, calificación de evaluaciones ; evaluación del aprendizaje, calificaciones, seguimiento académico, evaluar estudiantes
- Hablaba con los papás | Comunicación con padres de familia | comunicación con familias ~ ; padres de familia, reunión con padres, atención a padres, acudientes
- Daba clases virtuales | Clases virtuales | enseñanza virtual ~ ; educación virtual, plataformas virtuales, plataformas educativas, clases online, clases en línea, aulas virtuales, herramientas virtuales
- Hacía guías y material | Elaboración de guías y material de clase | material didáctico ~ ; material pedagógico, material de apoyo, recursos didácticos, guías de aprendizaje, guías de trabajo, material educativo
- Organizaba salidas y eventos | Organización de actividades escolares | organización de actividades ~ organización de eventos ; salidas pedagógicas, actividades extracurriculares, eventos institucionales, actividades escolares
c Pedagogía, Inclusión educativa, Inglés, Herramientas digitales para educación
s Google Classroom, PowerPoint, Zoom y Google Meet, Canva
# Trabajé en el campo | trabajo agropecuario | Operaria agrícola, Operario agrícola, Mayordomo, Recolectora, Recolector | finca cafe cultivo ganado flores cosecha jornalero agricultora agricultor trabajador agricola ganaderia ordeñador lechero vivero cultivo platano caña
v A las 5 de la mañana ya llevabas medio día.
- Sembraba y cosechaba | Siembra y cosecha | siembra y cosecha ~ siembra=siembra y cosecha, cosecha=siembra y cosecha ; labores agrícolas, labores de cultivo, manejo de cultivos, trabajo agrícola, labores de finca, labores de campo, oficios de finca
- Recogía café | Recolección de café | recolección de café ~ ; recolector de café, cultivo de café, cosecha de café, finca cafetera
- Cuidaba animales | Cuidado y manejo de animales | manejo de animales ~ cuidado de animales, alimentación de animales=cuidado y manejo de animales ; ganado, ganadería, semovientes, porcinos, porcícola, avícola, galpones, galpón, aves, cerdos, equinos, caballos, bovinos, pecuario, pecuarias
- Ordeñaba | Ordeño | ordeño ~ ; ordeño, lechería, hato lechero
- Fumigaba y abonaba | Fumigación y abono de cultivos | manejo de cultivos ~ fumigación=fumigación y abono de cultivos, fertilización=fumigación y abono de cultivos, abono=fumigación y abono de cultivos ; agroquímicos, control de plagas, manejo de plagas, fitosanitario, plaguicidas
- Podaba y desyerbaba | Poda y deshierbe | poda y deshierbe ~ poda=poda y deshierbe, deshierbe=poda y deshierbe ; malezas, jardinería, jardinero, jardines, zonas verdes
- Arreglaba cercas y corrales | Reparación de cercas y corrales | reparación de cercas y corrales ~ mantenimiento de cercas=reparación de cercas y corrales ; arreglo de cercas, corrales, alambrados, cercas eléctricas, levantamiento de cercas
- Manejaba guadaña o tractor | Operación de maquinaria agrícola | maquinaria agrícola ~ ; guadaña, tractor, tractorista
- Clasificaba y empacaba la cosecha | Clasificación y empaque de cosecha | clasificación y empaque ~ ; poscosecha, postcosecha, selección de fruta, empaque de fruta, clasificación de fruta, clasificación de flor, selección y empaque, empaque de flores
- Respondía por la finca | Administración de la finca | administración de finca ~ ; administrador de finca, manejo de finca, mayordomo, cuidado de la finca, encargado de finca
c Buenas prácticas agrícolas (BPA), Manejo de agroquímicos, Ganadería, Floricultura
s Guadaña, Tractor, Fumigadora
# Trabajé en salud | atención en salud | Auxiliar de enfermería, Enfermera, Enfermero, Auxiliar de farmacia, Auxiliar de odontología | hospital clinica drogueria eps ips camillera camillero regente laboratorio vacunacion odontologia farmacia
v “No le va a doler”. Y casi nunca dolía.
- Tomaba signos vitales | Toma de signos vitales | toma de signos vitales ~ signos vitales=toma de signos vitales ; toma de signos, monitoreo del paciente
- Bañaba y acomodaba a los pacientes | Higiene y confort de pacientes | cuidado básico de pacientes ~ higiene y confort=higiene y confort de pacientes, cuidado de pacientes ; cuidado básico, baño de pacientes, aseo del paciente, cuidados de enfermería, movilización de pacientes, cambios de posición, auxiliar de enfermería, enfermera
- Ponía inyecciones y sueros | Aplicación de inyecciones y líquidos intravenosos | aplicación de medicamentos ~ administración de medicamentos, inyectología=aplicación de inyecciones ; venopunción, canalización, canalizar, líquidos endovenosos, inyecciones
- Curaba heridas | Curación de heridas | curación de heridas ~ curaciones=curación de heridas ; heridas
- Llenaba la historia clínica | Registro en historia clínica | registro clínico ~ historia clínica=registro en historia clínica ; notas de enfermería, registros de enfermería, registros asistenciales
- Recibía a los pacientes | Recepción de pacientes | recepción de pacientes ~ atención a pacientes, atención al usuario ; admisiones, ingreso de pacientes, asignación de citas, orientación al usuario, atención al cliente, servicio al cliente
- Entregaba medicamentos | Entrega de medicamentos | entrega de medicamentos ~ dispensación=dispensación de medicamentos ; fórmulas médicas, venta de medicamentos, atención en droguería, atención en farmacia, servicio farmacéutico
- Contaba y organizaba los medicamentos | Inventario y organización de medicamentos | inventario de medicamentos ~ organización de medicamentos, almacenamiento de medicamentos=organización de medicamentos, $inventario ; fechas de vencimiento, control de vencimientos, recepción de medicamentos
- Tomaba muestras | Toma de muestras de laboratorio | toma de muestras ~ ; muestras de sangre, flebotomía, flebotomista
- Alistaba el consultorio | Alistamiento de consultorio | alistamiento de consultorio ~ preparación de consultorio=alistamiento de consultorio ; instrumental, preparación de equipos, alistamiento de equipos, alistamiento de insumos, asistir al médico, asistir al odontólogo
- Acompañaba a la familia | Acompañamiento a familias de pacientes | acompañamiento a familias ~ ; orientación a familiares, orientación a la familia, apoyo a familiares, educación al paciente, humanización, trato humanizado, trato humano
c Soporte vital básico, Primeros auxilios, Vacunación, Toma de muestras, Humanización en salud
s Tensiómetro, Historia clínica electrónica
# Nunca he trabajado | organización y apoyo a otras personas | Proyectos y responsabilidades | primer empleo sin experiencia estudiante bachiller joven practicante aprendiz sena recien graduado pasante
v ¿Organizar una fiesta? Presupuesto, logística y un tío difícil.
- Organicé una fiesta o un evento | Organización de un evento de principio a fin | organización de eventos ~ ; logística de eventos, eventos
- Les explicaba a los del salón | Apoyo académico a compañeros de estudio | facilidad para explicar ~ ; facilidad de expresión, facilidad de comunicación, habilidades comunicativas, comunicación asertiva, expresión verbal, fluidez verbal, habilidades de comunicación
- Cuidaba a mis hermanos menores | Cuidado de niños en casa | cuidado de niños ~ ; cuidado infantil, niñera, cuidado de menores
- Arreglo los celulares de la familia | Soporte básico de celulares | soporte básico ~ ; soporte técnico, reparación de celulares, herramientas tecnológicas, manejo de celulares
- Ayudé en el barrio o en la iglesia | Voluntariado comunitario | trabajo en equipo ~ voluntariado, trabajo comunitario, trabajo con comunidad=trabajo comunitario ; vocación de servicio, actitud de servicio, servicio a la comunidad
- Hice las prácticas | Prácticas de estudio en empresa | experiencia en prácticas ~ ; prácticas empresariales, prácticas laborales, práctica profesional, experiencia o prácticas, sin experiencia
- Vendía cosas en el colegio | Venta de productos por cuenta propia | ventas ~ ; experiencia en ventas, gusto por las ventas, habilidades comerciales, habilidad comercial, actitud comercial, orientación comercial, perfil comercial, habilidades en ventas
- Ayudaba en el negocio de la casa | Apoyo en negocio familiar | apoyo en negocio familiar ~ ; negocio familiar
c Excel, Inglés, Servicio al cliente, Primeros auxilios
s Word, Excel, PowerPoint, Canva
# Otra cosa |  |  | 
v No estaba en mi lista. Ahora sí está en tu hoja.
- Atendía gente | Atención a clientes | atención a clientes ~ $cliente ; atención al usuario, atención personalizada
- Manejaba plata | Manejo de dinero | manejo de dinero ~ manejo de efectivo ; manejo de caja, manejo de valores
- Tenía gente a cargo | Coordinación de [un equipo/{n} personas] | coordinación de equipo | 5 ~ $equipo
- Les enseñaba a los nuevos | Entrenamiento de personal nuevo | entrenamiento de personal ~ $nuevos
- Entregaba a tiempo | Cumplimiento de fechas de entrega | cumplimiento ~ puntualidad=cumplimiento de fechas de entrega, tiempos de entrega=cumplimiento de fechas de entrega, cumplimiento de tiempos=cumplimiento de fechas de entrega, cumplimiento de plazos=cumplimiento de fechas de entrega
- Manejaba máquinas o herramientas | Operación de máquinas y herramientas | manejo de herramientas ~ manejo de herramientas=manejo de máquinas o herramientas, herramientas manuales=manejo de máquinas o herramientas, manejo de máquinas=manejo de máquinas o herramientas, operación de máquinas=manejo de máquinas o herramientas, herramienta menor=manejo de máquinas o herramientas
- Hacía informes | Elaboración de informes | elaboración de informes ~ presentación de informes ; elaboración de reportes, presentación de reportes, informes de gestión, generación de informes, informes a gerencia, entrega de informes, preparación de informes
- Resolvía lo que saliera | Solución de problemas del día a día | solución de problemas ~ ; solución de inconvenientes, imprevistos, capacidad de solución
c Servicio al cliente, Excel, Seguridad y salud en el trabajo (50 horas)
s Excel, Word
`.trim().split('\n# ').map(b => {
  const [cab, ...L] = b.replace(/^# /, '').split('\n'), [dicho, area, cargos, busca] = cab.split('|').map(x => x.trim()), corta = x => x.split(',').map(y => y.trim()).filter(Boolean);
  return { dicho, area, cargos: corta(cargos), busca, piezas: L.filter(l => l[0] === '-').map(l => { const [x, p = ''] = l.slice(2).split(' ~ '), [d, e, f, n] = x.split(/ \| /); return { d: d.trim(), e: e.trim(), f: f.trim(), n: n ? +n : 0, p: p.trim() }; }), voz: L.find(l => /^v /.test(l))?.slice(2).trim() || '', cursos: corta(L.find(l => /^c /.test(l))?.slice(2) || ''), sabe: corta(L.find(l => /^s /.test(l))?.slice(2) || '') };
});
const OTRO = OFICIOS.length - 1;
// Buscar el oficio como lo escribiría cualquiera: primero las palabras tal cual, después sin importar el género («aseadora» y «aseador») y, si no, lo que más se parezca
const LLANO = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' '), RAIZ = w => w.length > 5 ? w.replace(/(as|os|es|a|o|e|s)$/, '') : w;
const DONDE = OFICIOS.map(o => ' ' + LLANO([o.dicho, o.cargos, o.busca, o.area].join(' '))), esta = (i, x) => DONDE[i].includes(' ' + x);
const SUELTAS = /^(de|del|en|la|el|las|los|un|una|al|y|con|por|para|como|mi|fui|era|soy)$/, COMUNES = /^(auxiliar|ayudant|asistent|operari|trabaj|tecnic|emplead|asesor|supervisor|coordinador|jef|encargad|oficial|profesional|servici|general)/;
const buscaOficio = texto => { const w = LLANO(texto).split(' ').filter(x => x && !SUELTAS.test(x)), todos = OFICIOS.map((_, i) => i).filter(i => i !== OTRO); if (!w.length) return { L: todos, justo: true };
  for (const v of [w, w.map(RAIZ)]) { const L = todos.filter(i => v.every(x => esta(i, x))); if (L.length) return { L, justo: true }; }
  const v = w.map(RAIZ).filter(x => x.length > 3 && !COMUNES.test(x)); return { L: todos.filter(i => v.some(x => esta(i, x))), justo: false }; };
// Lo guardado antes del 2026-12-23 recordaba posiciones y no frases: [oficio de hoy, primera tarea que se movió, dónde quedó cada una]
const ANTES = [[0,5,[6,7,8]],[1],[2,5,[6,7,8,9]],[3],[4],[5,3,[4,5,6,7]],[6,1,[2,3,4,5,6,7,8]],[7],[9,1,[2,3,4,5,6,7,8]],[10,5,[6,7,8,9]],[11,6,[7,8]],[12,1,[3,4,5,6,7,8,9,10]],[13,0,[10,9,11,1,2,3,6,7,8,12,13]],[14,2,[3,4,5,6,7,8]],[15,6,[7,8]],[16,6,[7,8]],[17,1,[2,3,4,5,6,7,8]],[18,3,[4,5,6,7,8]],[19,1,[2,4,5,6,7,8,9,10]],[20],[21],[22,5,[7,8,9]],[23,1,[2,3,4,5,6,8,10]],[24],[25]];
// Las listas que siguen se guardan por posición: lo nuevo va siempre al final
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
// ---- reconocer en una vacante lo que la persona hizo
const IGUAL = {
  cliente: 'atención al cliente, servicio al cliente, atención al público',
  reclamos: 'quejas y reclamos=atención de quejas y reclamos, quejas=atención de quejas, PQR=atención de quejas y reclamos (PQR), PQRS=atención de quejas y reclamos (PQRS), manejo de clientes difíciles ; solución de problemas, manejo de conflictos, solución de conflictos, solución de inconvenientes',
  caja: 'manejo de caja, manejo de efectivo, manejo de dinero ; caja registradora',
  cuadre: 'cuadre de caja, arqueo=arqueo de caja, cierre de caja',
  apertura: 'apertura y cierre del local=apertura o cierre del local, apertura y cierre del punto=apertura o cierre del local, apertura y cierre de tienda=apertura o cierre del local, apertura y cierre del establecimiento=apertura o cierre del local, apertura y cierre del almacén=apertura o cierre del local, apertura y cierre del restaurante=apertura o cierre del local, abrir y cerrar=apertura o cierre del local',
  aseo: 'orden y aseo, aseo y limpieza, limpieza del área=limpieza del área de trabajo, limpieza del puesto=limpieza del puesto de trabajo, aseo del área=aseo del área de trabajo, aseo del puesto=aseo del puesto de trabajo, limpieza del lugar, aseo del lugar, aseo y orden=orden y aseo, limpieza y orden=orden y limpieza, limpieza y aseo=aseo y limpieza',
  nuevos: 'capacitación de personal, inducción de personal, formación de personal, capacitación a nuevos=capacitación de personal nuevo ; entrenamiento de nuevos, capacitación de empleados',
  inventario: 'control de inventarios, manejo de inventarios, toma de inventarios, inventarios=control de inventarios',
  equipo: 'personal a cargo=coordinación de personal a cargo, manejo de personal, coordinación de personal, supervisión de personal, coordinación de equipos ; liderazgo, liderar equipos, gente a cargo, dirección de personal',
  metas: 'cumplimiento de metas, metas de ventas=cumplimiento de metas de ventas, metas comerciales=cumplimiento de metas comerciales ; metas, cumplimiento de presupuesto, cumplimiento de objetivos, orientación al logro, orientación a resultados',
  cartera: 'cobro de cartera, recuperación de cartera, recaudo de cartera ; gestión de cobro, gestión de cobranza, asesor de cobranza, auxiliar de cobranza, cobranza telefónica, campaña de cobranza, recuperación de deudas, gestión de cartera, cuentas por cobrar',
  empaque: 'empaque de productos, etiquetado de productos, empaque y embalaje=empaque, packing=empaque (packing) ; empaque, etiquetado, embalaje, rotulado, etiquetas',
  despacho: 'despacho de pedidos, despacho de mercancía',
  cocinar: 'preparación de alimentos, preparación de comidas, elaboración de alimentos ; preparación de menús, preparación de recetas, preparación de almuerzos, preparación de desayunos, elaboración de comidas',
  locativo: 'mantenimiento locativo=reparaciones locativas, reparaciones locativas, todero=reparaciones locativas, mantenimiento de instalaciones=reparaciones locativas ; mantenimiento correctivo',
  redes: 'redes sociales=manejo de redes sociales, community manager=manejo de redes sociales',
  volante: '; conducción segura, manejo defensivo, conducción defensiva, manejo preventivo, normas de tránsito, conducción responsable, manejo seguro',
};
// La raíz de una palabra: «tomar», «toma» y «tomando» son la misma, y «recibir» y «recepción» también
const FAMILIA = [[/^(atend|atiend)/, 'aten'], [/^recib/, 'recep'], [/^vend/, 'vent'], [/^resol[vu]/, 'solu'], [/^cerr/, 'cierr'], [/^sembr/, 'siembr'], [/^maquinari/, 'maquin'], [/^pintur/, 'pint'], [/^tintur/, 'tint'], [/^telefonic/, 'telefon'], [/^edit/, 'edicion'], [/^domiciliari/, 'domicili'], [/^planific/, 'plane'], [/^recog/, 'recolec'], [/^asesori/, 'asesor'], [/^crea/, 'cre'], [/^repon/, 'repos'], [/^acompanhant/, 'acompanh'], [/^desyerb|^desherb|^deshierb/, 'deshierb'], [/^manicur/, 'manicur'], [/^pedicur/, 'pedicur']];
const COLAS = [[/(amiento|imiento)$/, 3], [/(acion|icion)$/, 4], [/cion$/, 4], [/(ador|edor|idor)a?$/, 3], [/(ando|iendo)$/, 3], [/anza$/, 4], [/aje$/, 4], [/eza$/, 4], [/(ado|ada)$/, 3], [/(ido|ida)$/, 4], [/(ar|er|ir)$/, 3], [/[aeo]$/, 2]];
// las que se parecen a otra que no tiene nada que ver: «cargo» y «cargue», «habitación» y «hábito», «diligencia» y «diligenciar», «tintos» y «tintes», «baño» (bañarse) y «baños»
const APARTE = [[/^cargos?$/, 'cargo!'], [/^mantener$/, 'mantener!'], [/^habitacion/, 'habitacion!'], [/^diligencia(r|miento|ndo)/, 'diligenciar!'], [/^almacen(es)?$/, 'almacen!'], [/^negocios?$/, 'negocio!'], [/^medi(o|os|a|as|r)$/, 'medio!'], [/^existent/, 'existente!'], [/^transportador/, 'transportadora!'], [/^nivel(es)?$/, 'nivel!'], [/^medic[oa]s?$/, 'medico!'], [/^indicador/, 'indicador!'], [/^comunicados?$/, 'comunicado!'], [/^visitas?$/, 'visita!'], [/^ganad(os?|eri[oa]s?)$/, 'ganado!'], [/^conteos?$/, 'conteo!'], [/^tintos?$/, 'tinto!'], [/^registradoras?$/, 'registradora!'], [/^ordenes$/, 'ordenes!'], [/^banhos$/, 'banhos!']];
const raiz = w => { const u = APARTE.find(([r]) => r.test(w)); if (u) return u[1]; w = w.replace(/^(.{3,}[aei]r|dar|.{2,}(?:a|ie)ndo)(?:me|te|se|nos|l[aeo]s?)$/, '$1').replace(/([tdlnkr])s$/, '$1').replace(/([nrlzdj])es$|([aeiou])s$/, '$1$2'); const quita = () => { if (/sion$/.test(w) && w.length > 7) { w = w.slice(0, -3); return; } for (const [c, n] of COLAS) { const x = w.replace(c, ''); if (x !== w && x.length >= n) { w = x; return; } } }; quita(); if (/[cs]ion$/.test(w)) quita();
  w = w.replace(/qu$/, 'c').replace(/gu$/, 'g').replace(/([^u])ct$/, '$1c'); const f = FAMILIA.find(([r]) => r.test(w)); return f ? f[1] : w; };
const VACIAS = new Set('de la el los las y e o u a al en con por para del un una unos unas uno su sus que se como hasta varios varias muchas muchos lo mas sobre entre cada todo toda todos todas buen buena bueno excelente otros otras demas segun ser debe poder puede podra etc nuestro nuestra nuestros nuestras tu tus te le les nos si no'.split(' '));
const raices = s => String(s).toLowerCase().replace(/ñ/g, 'nh').normalize('NFD').replace(/n\u0303/g, 'nh').replace(/[\u0300-\u036f]/g, '').replace(/\[[^\]]*\]/g, ' ').split(/[^a-z0-9]+/).filter(w => w.length > 2 && !VACIAS.has(w)).map(raiz);
// Todas las formas en que una vacante pide una tarea. La fortaleza y lo escrito cuentan solos si tienen dos palabras o más; una palabra suelta vale únicamente si está puesta a mano
const entera = z => z.e.includes('[') ? z.f : z.e[0].toLowerCase() + z.e.slice(1), COJA = /^(puesto|precios|ante|salida|líquidos|confort|material|rutas|documentos|cuadre al)\b/;
const formas = z => z.formas ||= (() => { const [dice, pide = ''] = (() => { let a = [], b = []; const [x, y = ''] = z.p.split(';'); for (const [t, L] of [[x, a], [y, b]]) for (const p of t.split(',').map(p => p.trim()).filter(Boolean)) if (p[0] === '$') { const [m, n = ''] = IGUAL[p.slice(1)].split(';'); L.push(...m.split(',')); b.push(...n.split(',')); } else L.push(p); return [a, b]; })(), limpia = L => L.map(p => p.trim()).filter(Boolean);
  const una = (p, igual) => { const [a, b] = p.split('='); const r = [...new Set(raices(a.replace(/[()]/g, ' ')))], s = raices(a.replace(/\([^)]*\)/g, ' ')); return { r, t: b || (igual ? a : z.f), sola: 1, c: r.flatMap((w, i) => s.includes(w) ? [i] : []) }; }, L = [{ r: raices(z.f), t: z.f, propia: 1 }, ...limpia(dice).map(p => una(p, 1)), { r: raices(z.e), t: entera(z) }, ...(z.e.includes('[') ? [] : z.e.split(/ y | e |, /).filter(x => !COJA.test(x[0].toLowerCase() + x.slice(1))).map(x => ({ r: [...new Set(raices(x))], t: x[0].toLowerCase() + x.slice(1), trozo: 1 }))), ...limpia(pide || []).map(p => una(p, 0))]; return L.filter(x => x.r.length > (x.sola ? 0 : 1)); })();
// La vacante en raíces, con el renglón de cada una: dos palabras de frases distintas no se juntan
const enRaices = t => String(t).split(/[.;:\n•·|()]+/).flatMap((x, s) => raices(x).map(w => [w, s]));
// Dónde está una forma: todas sus palabras juntas y en orden, con una de más entre ellas como mucho («cuentas por cobrar» no es «cobro de cuentas»)
const halla = (W, r) => { const L = []; for (let a = 0; a < W.length; a++) { if (!r.includes(W[a][0])) continue; const V = W.slice(a, a + r.length + (r.length > 1 ? 1 : 0)).filter(x => x[1] === W[a][1]).map(x => x[0]), D = r.map(x => V.indexOf(x)); if (D.every((x, i) => x >= 0 && (!i || x > D[i - 1]))) L.push(D.map(x => a + x)); } return L; };
// Con qué palabras se nombra: primero las que la vacante usa tal cual, y cada una más solo si responde a algo distinto de lo que piden (tres como mucho)
const nombra = (z, H, V) => { const lit = t => V.includes(' ' + LLANO(t).trim() + ' '), varios = H.filter(h => h.trozo).length > 1, T = new Map();
  for (const h of H.filter(h => h.t !== z.f || h.propia || lit(z.f))) { const t = h.trozo && varios ? entera(z) : h.t, x = T.get(t) || { p: 1e9, r: [] }; T.set(t, { p: Math.min(x.p, ...h.D.flat()), r: [...new Set([...x.r, ...h.r])] }); }
  const S = [...T.keys()], L = [], U = [], ya = new Set(), n = t => T.get(t).r.length; S.sort((a, b) => lit(b) - lit(a) || (lit(a) ? raices(b).length - raices(a).length : 0) || n(b) - n(a));
  for (const t of S) { const r = raices(t); if (L.length < 3 && T.get(t).r.some(w => !ya.has(w)) && !U.some(u => r.every(w => u.includes(w)) || u.every(w => r.includes(w)))) { L.push(t); U.push(r); T.get(t).r.forEach(w => ya.add(w)); } } return L.length ? L.sort((a, b) => T.get(a).p - T.get(b).p) : [z.f]; };
// Qué pide de cada trabajo, en el orden en que lo pide. Lo que la persona ya marcó va primero y nada se cuenta dos veces: un requisito, una prueba. P: [trabajo, oficio, tareas marcadas]
// La misma vacante se consulta en cada toque: lo ya buscado se recuerda
const LEIDA = {};
const cruza = (texto, P) => { if (LEIDA.t !== texto) Object.assign(LEIDA, { t: texto, W: enRaices(texto), V: ' ' + LLANO(texto) + ' ', H: new Map() }); const { W, V } = LEIDA, busca = z => { if (!LEIDA.H.has(z)) LEIDA.H.set(z, formas(z).map(x => ({ t: x.t, r: x.r, trozo: x.trozo, propia: x.propia, D: halla(W, x.r).map(d => x.c ? x.c.map(i => d[i]) : d) })).filter(x => x.D.length)); return LEIDA.H.get(z); }, tapado = new Set(), R = [], C = P.flatMap(([i, o, T]) => OFICIOS[o].piezas.map((z, k) => ({ i, k, z, si: k in T, H: busca(z) }))).filter(c => c.H.length);
  for (const si of [true, false]) for (const c of C) if (c.si === si) { const H = c.H.filter(h => h.D.some(d => d.some(p => !tapado.has(p)))); if (!H.length) continue; R.push({ i: c.i, k: c.k, L: nombra(c.z, H, V), p: Math.min(...H.flatMap(h => h.D.flat())) }); if (si) for (const h of c.H) h.D.flat().forEach(p => tapado.add(p)); }
  return R.sort((a, b) => a.p - b.p).map(({ i, k, L }) => [i, k, L]); };

// Lo que suelen pedir las vacantes, escrito de varias maneras (sin tildes)
const PIDEN = [
  ['curso', 'Manipulación de alimentos', /manipula\w* de alimentos|carne de manipul/], ['curso', 'Trabajo en alturas', /\balturas\b/], ['curso', 'Seguridad y salud en el trabajo (50 horas)', /sg ?-?sst|50 horas/], ['curso', 'Primeros auxilios', /primeros auxilios/], ['curso', 'Soporte vital básico', /soporte vital|\bbls\b/], ['curso', 'Montacargas', /montacarg/], ['curso', 'Vigilancia y seguridad privada', /curso\w* de vigilancia|fundamentacion en vigilancia|reentrenamiento/], ['curso', 'Manejo defensivo', /manejo defensivo/], ['curso', 'Servicio al cliente', /curso\w* (de|en) servicio al cliente/],
  ['sabe', 'Excel', /excel|ofimatic|paquete office|microsoft office/], ['sabe', 'Word', /\bword\b|ofimatic|paquete office|microsoft office/], ['sabe', 'PowerPoint', /power ?point/], ['sabe', 'SAP', /\bsap\b/], ['sabe', 'Siigo', /siigo/], ['sabe', 'World Office', /world office/], ['sabe', 'CRM', /\bcrm\b/], ['sabe', 'Datáfono', /datafono/], ['sabe', 'Sistema POS', /\bpos\b/], ['sabe', 'Caja registradora', /caja registradora|manejo de caja/], ['sabe', 'Canva', /canva/], ['sabe', 'Photoshop', /photoshop|suite adobe/], ['sabe', 'Meta Business Suite', /meta ads|facebook ads|meta business|pauta digital/], ['sabe', 'Waze y Google Maps', /waze|google maps/], ['sabe', 'WhatsApp Business', /whatsapp business/],
  ['dispo', 0, /disponibilidad inmediata|ingreso inmediato|contratacion inmediata/], ['dispo', 1, /tiempo completo/], ['dispo', 2, /medio tiempo/], ['dispo', 3, /fines? de semana|domingos?|festivos/], ['dispo', 4, /turnos? rotativ/], ['dispo', 5, /nocturn|turnos? de noche/], ['dispo', 6, /\bviajar\b|disponibilidad de viaj/], ['dispo', 7, /cambio de (ciudad|residencia)/], ['dispo', 8, /remot|teletrabajo|desde casa|home office/],
  ['lic', 'A1', /\ba1\b/], ['lic', 'A2', /\ba2\b/], ['lic', 'B1', /\bb1\b/], ['lic', 'B2', /\bb2\b/], ['lic', 'B3', /\bb3\b/], ['lic', 'C1', /\bc1\b/], ['lic', 'C2', /\bc2\b/], ['lic', 'C3', /\bc3\b/], ['lic', 'Moto propia', /moto propia|contar con moto|tener moto|con moto\b/], ['lic', 'Carro propio', /(carro|vehiculo) propio/], ['lic', 'Tarjeta profesional', /tarjeta profesional/],
  ['idioma', 'Inglés', /\bingles\b|bilingue|english/], ['idioma', 'Portugués', /portugues/], ['idioma', 'Francés', /\bfrances\b/],
  ['estudio', 1, /bachiller/], ['estudio', 2, /\btecnic[oa]s?\b/], ['estudio', 3, /tecnolog[oa]s?\b/], ['estudio', 4, /profesional en|universitari|pregrado/]];
