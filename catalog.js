export const sources=[
 ['Городской дворец культуры Бийска. История дворца','https://www.gdkbiysk.ru/istorija-dvorca/'],
 ['Е. Гаврилов. Дворец культуры Бийского химического комбината','https://www.vtourisme.com/altaj/infrastruktura/altajskij-kraj/bijsk/1702-dvorets-kultury-khimkombinata'],
 ['«Бийский рабочий». Посёлок химиков и строительство дворца','https://biwork.ru/news/poselok-himikov-strojka-odin-iz-samyh-bolsih-rajonov-goroda'],
 ['И. Рязанова. Путеводитель по Бийску, с. 144–145','https://www.bti.secna.ru/img_bti/put/putevoditel_Biysk.pdf#page=73'],
 ['Barnaulheritage.ru. Городской дворец культуры','https://barnaulheritage.ru/bu/1053-gorodskoy-dvorets-kultury'],
 ['«Бийский рабочий». 60 лет яркой истории','https://biwork.ru/kultura/62352-let-arkoj-istorii-gorodskoj-dvorec-kultury-otprazdnoval-svoj-ubilej'],
 ['Культура.РФ. Бийский городской дворец культуры','https://www.culture.ru/institutes/82231/biiskii-gorodskoi-dvorec-kultury'],
 ['Контур здания и площадь © участники OpenStreetMap, ODbL','https://www.openstreetmap.org/way/44676724'],
 ['Спутниковые снимки Esri World Imagery','https://www.arcgis.com/home/webmap/viewer.html?center=85.14505,52.51322&level=19&basemapUrl=https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'],
 ['Парковый фасад. «Бийский рабочий»','https://biwork.ru/blagoustrojstvo/49060-lavocki-v-puti-obustrojstvo-plosadok-za-gdk-perenesli-na-sleduusij-god'],
 ['ГДК. Контакты и проезд','https://www.gdkbiysk.ru/kontakty/'],
 ['ГДК. Творческие коллективы','https://www.gdkbiysk.ru/tvorcheskie-kollektivy/'],
 ['ГДК. Дворец сегодня','https://www.gdkbiysk.ru/dvorec-segodnja/'],
 ['ГДК. Детская студия искусств. Страницы истории','https://www.gdkbiysk.ru/dsi-stranicy-istorii/'],
 ['ГДК. Театр «Огонёк»','https://www.gdkbiysk.ru/lr-2/'],
 ['ГДК. Кукольный театр «Добрята»','https://www.gdkbiysk.ru/lr-6/'],
 ['ГДК. Ансамбль «Озорники»','https://www.gdkbiysk.ru/qq-6/'],
 ['ГДК. Вокальный ансамбль «Семья»','https://www.gdkbiysk.ru/qq-10/'],
 ['ГДК. Ансамбль «Адажио»','https://www.gdkbiysk.ru/6473-2/'],
 ['ГДК. Бальный клуб «Геликон»','https://www.gdkbiysk.ru/lr-3/'],
 ['Т. М. Степанская. Об историко-архитектурной ценности дворца (DOC)','https://www.gdkbiysk.ru/wp-content/uploads/2013/03/cennoct.doc']
];
export const photos=[
 ['pic187.jpg','Левое крыло и лоджия','7 января 2009',4],
 ['pic375.jpg','Главный фасад','22 марта 2013',4],
 ['pic376.jpg','Дата на фронтоне','22 марта 2013',4],
 ['pic377.jpg','Капители и лепной фриз','22 марта 2013',4],
 ['pic186.jpg','Площадь перед дворцом','7 января 2009',4],
 ['ph81941.webp','Дворец на архивной фотографии','Из юбилейного репортажа',5],
 ['ph81951.webp','Колонны в интерьере','Из юбилейного репортажа',5],
 ['ph81949.webp','Роспись плафона','Из юбилейного репортажа',5],
 ['ph81946.webp','В зрительном зале','Из юбилейного репортажа',5],
 ['ph81937.webp','Урок фортепиано','Музыкальный класс',5],
 ['ph81939.webp','Куклы на репетиции','За кулисами',5],
 ['ph81947.webp','Подготовка декораций','За кулисами',5],
 ['6473-2_0.jpg','У станка','Ансамбль «Адажио»',18],
 ['6473-2_1.jpg','Классический танец','Ансамбль «Адажио»',18],
 ['lr-2_1.jpg','Сцена из спектакля','Театр «Огонёк»',14],
 ['lr-2_2.jpg','Встреча персонажей','Театр «Огонёк»',14],
 ['lr-3_1.jpg','Бальный танец','Клуб «Геликон»',19],
 ['lr-3_2.jpg','У балюстрады','Клуб «Геликон»',19],
 ['qq-6_4.jpg','После репетиции','Ансамбль «Озорники»',16]
];
export function source(i,label=sources[i][0]){
 return `<a href="${sources[i][1]}" target="_blank" rel="noopener">${label}</a>`
}
export function credit(i){
 let [,,cap,s]=photos[i];return cap+' · '+source(s,s===5?'Сергей Кулыгин, «Бийский рабочий»':s===4?'Barnaulheritage.ru':'Архив ГДК')
}
