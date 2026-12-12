const EXTRAS=[['Tarjeta con dedicatoria',0],['Chocolates',18000],['Peluche pequeño',25000],['Globo con mensaje',12000]];
const ENTREGA=['Fecha y hora de entrega: ___','Dirección de entrega: ___','Mensaje para la tarjeta: ___'];
window.NEGOCIO={nombre:'Primavera Floristería',lema:'Flores y arreglos florales',ciudad:'Pasto',whatsapp:'573154156252',correo:'',
direccion:'Calle 00 # 00-00, Pasto',mapaEmbed:'',logo:'',video:['img/baner1.mp4','img/baner2.mp4','img/baner3.mp4'],videoMovil:'baner1.mp4',poster:'img/rosasrojas.jpg',fotos:['banner1.svg','banner2.svg','banner3.svg'],enviarFoto:false,promos:false,carrito:true,
efectos:{petalos:true,rosa:true},kicker:'Ramos · Arreglos · Detalles',tiendaKicker:'Nuestra tienda',
redes:{instagram:'',facebook:'',tiktok:''},
pedidoAsk:['Nombre: ___','Fecha y hora de entrega: ___','Dirección de entrega: ___','Mensaje para la tarjeta: ___'],
horario:{texto:'Lunes a sábado: 8:00 a. m. – 7:00 p. m. · Domingos y festivos: 9:00 a. m. – 2:00 p. m.',abre:8,cierra:19},
hero:{titulo:'Flores que hablan',acento:'por ti',texto:'Ramos, arreglos y detalles para cada ocasión, preparados con cariño y entregados a domicilio. Elige, personaliza y pide por WhatsApp.'},
nosotros:{titulo:'Flores con alma',resumen:'Cuéntales aquí en pocas líneas quiénes son y qué los hace diferentes.',texto:'Escribe aquí la historia de Primavera Floristería: cómo empezó, quiénes preparan cada arreglo y qué quieres que sienta cada cliente al recibir un detalle.',puntos:['Flores frescas','Diseños con cariño','Entrega puntual'],
bloques:[{t:'Cómo empezamos',x:'Escribe aquí cómo nació la floristería.',foto:'funebre3.webp'},{t:'Nuestros arreglos',x:'Cuenta cómo preparan los arreglos y qué los hace especiales.',foto:'funebre6.webp'}]},
secciones:[
{id:'ramos',n:'Ramos',e:'💐',foto:'bouquet7.webp',ask:ENTREGA,ex:EXTRAS,items:[
{n:'Ramo de rosas rojas',foto:'buquet8.webp',d:'Rosas rojas con follaje y papel de regalo.',p:120000,op:[{g:'Cantidad',o:[['12 rosas',0],['24 rosas',90000],['50 rosas',250000]]}]},
{n:'Ramo de rosas rosadas',foto:'buquet6.webp',d:'Rosas rosadas con flor de relleno.',p:110000,op:[{g:'Cantidad',o:[['12 rosas',0],['24 rosas',85000]]}]},
{n:'Ramo clásico en papel negro',foto:'imagen1.webp',d:'Elegante, con rosas rojas y cinta dorada.',p:135000,t:'Favorito'},
{n:'Ramo mixto de temporada',foto:'imagen2.webp',d:'Rosas y flores de temporada.',p:95000,antes:110000,t:'¡Oferta!'},
{n:'Rosa individual',foto:'imagen3.webp',d:'Una rosa con envoltura de regalo.',p:15000,op:[{g:'Color',o:[['Roja',0],['Rosada',0],['Blanca',0]]}]}]},
{id:'arreglos',n:'Arreglos florales',e:'🌷',foto:'buquet1.webp',ask:ENTREGA,ex:EXTRAS,items:[
{n:'Arreglo en jarrón de vidrio',foto:'imagen4.webp',d:'Rosas rojas y rosadas en jarrón.',p:140000},
{n:'Arreglo en canasta',foto:'imagen5.webp',d:'Flores mixtas en canasta de mimbre.',p:120000},
{n:'Girasoles y rosas',foto:'imagen6.webp',d:'Alegría y romance en un solo ramo.',p:130000,t:'Nuevo'},
{n:'Caja redonda de rosas',foto:'cajas1.webp',d:'Rosas en caja redonda.',p:150000,op:[{g:'Color',o:[['Rojas',0],['Rosadas',0],['Blancas',0]]}]}]},
{id:'detalles',n:'Cajas y detalles',e:'🎁',foto:'cajas2.webp',ask:ENTREGA,ex:[['Tarjeta con dedicatoria',0],['Globo con mensaje',12000]],items:[
{n:'Caja sorpresa de flores y chocolates',foto:'cajas3webp.webp',d:'Flores, chocolates y tarjeta.',p:125000,t:'Regalo'},
{n:'Caja corazón con rosas',foto:'cajas4.webp',d:'Caja en forma de corazón con rosas.',p:160000},
{n:'Peluche con rosas',foto:'imagen5.webp',d:'Peluche mediano con tres rosas.',p:90000}]},
{id:'condolencias',n:'Condolencias',e:'🕊️',foto:'funebre3.webp',ask:['Nombre de la persona y lugar de la sala: ___','Fecha y hora de entrega: ___','Mensaje para la tarjeta: ___'],items:[
{n:'Corona fúnebre',foto:'funebre2.webp',d:'Corona con rosas blancas.',p:220000},
{n:'Corazón de condolencias',foto:'funebre1.webp',d:'Corazón de rosas blancas y rosadas.',p:280000},
{n:'Abanico fúnebre',foto:'funebre4.webp',d:'Abanico de rosas blancas.',p:175000}]},
{id:'eventos',n:'Bodas y eventos',e:'💍',foto:'funebre4.webp',ask:['Fecha y lugar del evento: ___','Tipo de evento y número de invitados: ___','Colores o estilo que te gustan: ___'],items:[
{n:'Ramo de novia',foto:'funebre5.webp',d:'Rosas blancas y rosadas con flor de relleno.',p:180000},
{n:'Centro de mesa',foto:'funebre6.webp',d:'Precio por unidad.',p:90000,op:[{g:'Cantidad',o:[['1 unidad',0],['5 unidades',320000]]}]},
{n:'Arco floral (cotizar)',foto:'funebre7.webp',d:'Precio desde. Cuéntanos tu evento y te cotizamos.',p:450000}]}]};
