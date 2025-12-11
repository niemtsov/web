/* global getCart, addToCart */

const songsData = {
  confessa: {
    id: "confessa",
    title: "Confesѕa",
    cover_image: "images/celentano.jpg",
    description:
      "Відома пісня італійського співака та актора Адріано Челентано, що написана разом з композитором Джанні Белою та поетом Моголом. Багато слухачів називають її найпопулярнішою та найкрасивішою композицією Челентано двотисячних.",
    youtube_id: "g5HwB55Pqno",
    price: 150,
    related_songs: [
      {
        id: "et_si_tu_n_existais_pas",
        title: "Et si tu n'existais pas",
        cover_image: "images/joe_dassin_2.jpg",
        price: 150,
      },
      {
        id: "my_sweet_and_tender_beast",
        title: "Вальс з к/ф «Мій ласкавий та ніжний звір»",
        cover_image: "images/doga.jpg",
        price: 150,
      },
      {
        id: "nocturne",
        title: "Ноктюрн",
        cover_image: "images/babajanyan.jpg",
        price: 150,
      },
    ],
  },
  my_sweet_and_tender_beast: {
    id: "my_sweet_and_tender_beast",
    title: "Вальс з к/ф «Мій ласкавий і ніжний звір»",
    cover_image: "images/doga.jpg",
    description:
      "Вальс до фільму «Мій ласкавий і ніжний звір» Євген Дога написав за одну літню ніч, імпровізуючи на знімальному майданчику. Композицію чекало самостійне життя: вона стала культовою любовної мелодією, багато молодят вибирають її для свого першого весільного танцю. Музика звучала на відкритті Олімпіад в 1980 і 2014 році.",
    youtube_id: "V0bR_hVKD1A",
    price: 150,
    related_songs: [
      {
        id: "blue_eternity",
        title: "Синя вічність",
        cover_image: "images/magomajev.jpg",
        price: 150,
      },
      {
        id: "confessa",
        title: "Confessa",
        cover_image: "images/celentano.jpg",
        price: 150,
      },
      {
        id: "draw_me_a_night",
        title: "Намалюй мені ніч",
        cover_image: "images/skoryk.jpg",
        price: 150,
      },
    ],
  },

  a_toi: {
    id: "a_toi",
    title: "À toi",
    cover_image: "images/joe_dassin.jpg",
    description:
      "Романтична пісня Джо Дассена з його альбому 1976 року «Le Jardin du Luxembourg». Разом зі співаком композицію створили Жан Бодло, П'єр Деланое, Клод Лемесль.",
    youtube_id: "xJuiG4c-EWU",
    price: 150,
    related_songs: [
      {
        id: "voila",
        title: "Voilà",
        cover_image: "images/pravi.jpg",
        price: 150,
      },
      {
        id: "et_si_tu_n_existais_pas",
        title: "Et si tu n'existais pas",
        cover_image: "images/joe_dassin_2.jpg",
        price: 150,
      },
      {
        id: "draw_me_a_night",
        title: "Намалюй мені ніч",
        cover_image: "images/skoryk.jpg",
        price: 150,
      },
    ],
  },

  et_si_tu_n_existais_pas: {
    id: "et_si_tu_n_existais_pas",
    title: "Et si tu n'existais pas",
    cover_image: "images/joe_dassin_2.jpg",
    description:
      "Одна з найвідоміших пісень Джо Дассена. Вірші П'єра Деланое і Клода Лемеля, музика Тото Кутуньо і Паскуале Лозіто.",
    youtube_id: "MC4uOZMWRGI",
    price: 150,
    related_songs: [
      {
        id: "red_rue",
        title: "Червона рута",
        cover_image: "images/ivasiuk.jpeg",
        price: 150,
      },
      {
        id: "a_toi",
        title: "À toi",
        cover_image: "images/joe_dassin.jpg",
        price: 150,
      },
      {
        id: "voila",
        title: "Voilà",
        cover_image: "images/pravi.jpg",
        price: 150,
      },
    ],
  },

  minefield_flowers: {
    id: "minefield_flowers",
    title: "Квіти мінних зон",
    cover_image: "images/vakarchuk.jpeg",
    description:
      "Пісню «Квіти мінних зон» Святослав Вакарчук написав декілька років тому, і вона мала увійти у новий альбом «Океан Ельзи». І зараз вона звучить особливо чуттєво.",
    youtube_id: "ID1ecOHNp_A",
    price: 150,
    related_songs: [
      {
        id: "independence",
        title: "Незалежність",
        cover_image: "images/vakarchuk_5.jpeg",
        price: 150,
      },
      {
        id: "moment",
        title: "Мить",
        cover_image: "images/vakarchuk_3.jpeg",
        price: 150,
      },
      {
        id: "hug_me",
        title: "Обійми",
        cover_image: "images/vakarchuk_2.jpeg",
        price: 150,
      },
    ],
  },

  hold_on: {
    id: "hold_on",
    title: "Тримай",
    cover_image: "images/soloviy.jpg",
    description:
      "«Тримай» — перший сингл з дебютного альбому Христини Соловій «Жива Вода» (2015). Слова та музику до пісні написала сама співачка.",
    youtube_id: "uswaQb4ftyQ", // у вихідному коді URL, тож ID невідомий
    price: 150,
    related_songs: [
      {
        id: "stefania",
        title: "Стефанія",
        cover_image: "images/kalush.jpg",
        price: 150,
      },
      {
        id: "red_rue",
        title: "Червона рута",
        cover_image: "images/ivasiuk.jpeg",
        price: 150,
      },
      {
        id: "no_promises_no_forgivness",
        title: "Ні обіцянок, ні пробачень",
        cover_image: "images/pavlik.jpg",
        price: 150,
      },
    ],
  },

  hug_me: {
    id: "hug_me",
    title: "Обійми",
    cover_image: "images/vakarchuk_2.jpeg",
    description:
      "Пісню «Обійми» гурт «Океан Ельзи» випустив у 2013 році у альбомі «Земля». Вона стала однією з найбільш відомих композицій Святослава Вакарчука. ",
    youtube_id: "WeV5XR1QIlg", // у вихідному коді URL, тож ID невідомий
    price: 150,
    related_songs: [
      {
        id: "dont_ask",
        title: "Не питай",
        cover_image: "images/vakarchuk_6.jpeg",
        price: 150,
      },
      {
        id: "minefield_flowers",
        title: "Квіти мінних зон",
        cover_image: "images/vakarchuk.jpeg",
        price: 150,
      },
      {
        id: "in_the_line_of_fire",
        title: "На лінії вогню",
        cover_image: "images/vakarchuk_4.jpeg",
        price: 150,
      },
    ],
  },

  red_rue: {
    id: "red_rue",
    title: "Червона рута",
    cover_image: "images/ivasiuk.jpeg",
    description:
      "«Червона рута» — естрадна пісня Володимира Івасюка, написана ним у 1970 році. Стала однією з найвідоміших і найвідоміших українських пісень у світі. ",
    youtube_id: "7oBfgngEZew",
    price: 150,
    related_songs: [
      {
        id: "kyiv_of_mine",
        title: "Як тебе не любити, Києве мій!",
        cover_image: "images/shamo.jpg",
        price: 150,
      },
      {
        id: "the_song_will_be_between_us",
        title: "Пісня буде поміж нас",
        cover_image: "images/ivasiuk_2.jpg",
        price: 150,
      },
      {
        id: "chornobryvtsi",
        title: "Чорнобривці",
        cover_image: "images/vermenych.png",
        price: 150,
      },
    ],
  },

  kyiv_of_mine: {
    id: "kyiv_of_mine",
    title: "Як тебе не любити, Києве мій!",
    cover_image: "images/shamo.jpg",
    description:
      "Пісню «Як тебе не любити, Києве мій» написав композитор Ігор Шамо на слова поета Дмитра Луценка у 1962 році. З 2014 року композиція стала офіційним гімном Києва.",
    youtube_id: "xjU4CL-UHKo",
    price: 150,
    related_songs: [
      {
        id: "red_rue",
        title: "Червона рута",
        cover_image: "images/ivasiuk.jpeg",
        price: 150,
      },
      {
        id: "marichka",
        title: "Марічка",
        cover_image: "images/sabadash.jpg",
        price: 150,
      },
      {
        id: "i_love_only_you",
        title: "Я люблю тільки тебе",
        cover_image: "images/ponomaryov.jpg",
        price: 150,
      },
    ],
  },

  solider: {
    id: "solider",
    title: "Cолдат",
    cover_image: "images/5nizza.png",
    description:
      "Пісня «Я солдат» вийшла в далекому 2002 році. А у 2022 Сергій Бабкін зняв кліп з новим варіантом пісні.",
    youtube_id: "4fIsEA909Sw",
    price: 150,
    related_songs: [
      {
        id: "by_the_poplar",
        title: "Біля тополі",
        cover_image: "images/shumei.jpg",
        price: 150,
      },
      {
        id: "people_are_like_ships",
        title: "Люди, як кораблі",
        cover_image: "images/skriabin.jpg",
        price: 150,
      },
      {
        id: "red_rue",
        title: "Червона рута",
        cover_image: "images/ivasiuk.jpeg",
        price: 150,
      },
    ],
  },

  by_the_poplar: {
    id: "by_the_poplar",
    title: "Біля тополі",
    cover_image: "images/shumei.jpg",
    description:
      "Композиція «Біля тополі» гурту Enej зазвучала по-новому у виконанні співака Shumei під час війни в Україні. Пропоную вам свій фортепіанний варіант.",
    youtube_id: "gJa4ESHU_js",
    price: 150,
    related_songs: [
      {
        id: "no_promises_no_forgivness",
        title: "Ні обіцянок, ні пробачень",
        cover_image: "images/pavlik.jpg",
        price: 150,
      },
      {
        id: "i_love_only_you",
        title: "Я люблю тільки тебе",
        cover_image: "images/ponomaryov.jpg",
        price: 150,
      },
      {
        id: "champagne_eyes",
        title: "Шампанські очі",
        cover_image: "images/pianoboy.jpg",
        price: 150,
      },
    ],
  },

  people_are_like_ships: {
    id: "people_are_like_ships",
    title: "Люди, як кораблі",
    cover_image: "images/skriabin.jpg",
    description:
      "Сингл зі студійного альбому «Танго» українського музичного гурту «Скрябін». Пісня вийшла у березні 2005 року.",
    youtube_id: "dgKleOygWlQ",
    price: 150,
    related_songs: [
      {
        id: "champagne_eyes",
        title: "Шампанські очі",
        cover_image: "images/pianoboy.jpg",
        price: 150,
      },
      {
        id: "by_the_poplar",
        title: "Біля тополі",
        cover_image: "images/shumei.jpg",
        price: 150,
      },
      {
        id: "solider",
        title: "Солдат",
        cover_image: "images/5nizza.png",
        price: 150,
      },
    ],
  },

  two_colors: {
    id: "two_colors",
    title: "Два кольори",
    cover_image: "images/bilash.jpg",
    description:
      "«Два кольори» — популярна українська пісня, написана у 1964 році. Музика Олександра Білаша, слова Дмитра Павличка. Композиція звучала у виконанні багатьох відомих співаків, таких як Дмитро Гнатюк та Василь Зінкевич.",
    youtube_id: "UQ5E9ndbrKg",
    price: 150,
    related_songs: [
      {
        id: "oh_the_red_viburnum_in_the_meadow",
        title: "Ой, у лузі червона калина",
        cover_image: "images/charnetskyi.jpg",
        price: 150,
      },
      {
        id: "chornobryvtsi",
        title: "Чорнобривці",
        cover_image: "images/vermenych.png",
        price: 150,
      },
      {
        id: "kyiv_of_mine",
        title: "Як тебе не любити, Києве мій?",
        cover_image: "images/shamo.jpg",
        price: 150,
      },
    ],
  },

  oh_the_red_viburnum_in_the_meadow: {
    id: "oh_the_red_viburnum_in_the_meadow",
    title: "Ой, у лузі червона калина",
    cover_image: "images/charnetskyi.jpg",
    description:
      "Пісня «Ой у лузі червона калина» стала всесвітньо відомою після її виконання лідером гурту «Бумбокс» Андрієм Хливнюком.",
    youtube_id: "QkWBQkFKs9s",
    price: 150,
    related_songs: [
      {
        id: "stefania",
        title: "Стефанія",
        cover_image: "images/kalush.jpg",
        price: 150,
      },
      {
        id: "by_the_poplar",
        title: "Біля тополі",
        cover_image: "images/shumei.jpg",
        price: 150,
      },
      {
        id: "strongly",
        title: "Сильно",
        cover_image: "images/monatik.png",
        price: 150,
      },
    ],
  },

  stefania: {
    id: "stefania",
    title: "Stefania",
    cover_image: "images/kalush.jpg",
    description:
      "«Стефанія» — пісня, з якою гурт Kalush Orchestra представляв Україну на Пісенному конкурсі Євробачення 2022 та переміг.",
    youtube_id: "F7SoCDkwLds",
    price: 150,
    related_songs: [
      {
        id: "strongly",
        title: "Сильно",
        cover_image: "images/monatik.png",
        price: 150,
      },
      {
        id: "home",
        title: "Додому",
        cover_image: "images/dan_balan.jpg",
        price: 150,
      },
      {
        id: "two_colors",
        title: "Два кольори",
        cover_image: "images/bilash.jpg",
        price: 150,
      },
    ],
  },

  home: {
    id: "home",
    title: "Додому",
    cover_image: "images/dan_balan.jpg",
    description: "Пісня, що стала відомою у дуеті Тіни Кароль та Дана Балана.",
    youtube_id: "MZJFPi8N1Vo",
    price: 150,
    related_songs: [
      {
        id: "solider",
        title: "Я солдат",
        cover_image: "images/5nizza.png",
        price: 150,
      },
      {
        id: "the_little_night",
        title: "Ніченька",
        cover_image: "images/tina_karol_.jpg",
        price: 150,
      },
      {
        id: "strongly",
        title: "Сильно",
        cover_image: "images/monatik.png",
        price: 150,
      },
    ],
  },

  by_the_black_sea: {
    id: "by_the_black_sea",
    title: "Край Чорного моря",
    cover_image: "images/utiosov.jpg",
    description:
      "Край Чорного моря» — пісня, написана в 1951 році поетом Семеном Кирсановим і композитором Модестом Табачниковим спеціально для Леоніда Утьосова. Вона стала одним з головних творів його репертуару і своєрідною візитною карткою Одеси.",
    youtube_id: "uVZIJOouwvI",
    price: 150,
    related_songs: [
      {
        id: "blue_eternity",
        title: "Синя вічність",
        cover_image: "images/magomajev.jpg",
        price: 150,
      },
      {
        id: "two_colors",
        title: "Два кольори",
        cover_image: "images/bilash.jpg",
        price: 150,
      },
      {
        id: "draw_me_a_night",
        title: "Намалюй мені ніч",
        cover_image: "images/skoryk.jpg",
        price: 150,
      },
    ],
  },

  strongly: {
    id: "strongly",
    title: "Сильно",
    cover_image: "images/monatik.png",
    description:
      "У фортепіанній обробці звучить одна з найчуттєвіших пісень Монатіка — «Сильно».",
    youtube_id: "rWQbUgSVDZw",
    price: 150,
    related_songs: [
      {
        id: "stefania",
        title: "Stefania",
        cover_image: "images/kalush.jpg",
        price: 150,
      },
      {
        id: "home",
        title: "Додому",
        cover_image: "images/dan_balan.jpg",
        price: 150,
      },
      {
        id: "oh_the_red_viburnum_in_the_meadow",
        title: "Ой, у лузі червона калина",
        cover_image: "images/charnetskyi.jpg",
        price: 150,
      },
    ],
  },

  blue_eternity: {
    id: "blue_eternity",
    title: "Синя вічність",
    cover_image: "images/magomajev.jpg",
    description:
      "«Синю вічність» називають головною піснею Мусліма Магомаєва. Автором слів став Геннадій Козловський, а музику написав сам Маестро.",
    youtube_id: "sEs1lN9RwIc",
    price: 150,
    related_songs: [
      {
        id: "by_the_black_sea",
        title: "Край Чорного моря",
        cover_image: "images/utiosov.jpg",
        price: 150,
      },
      {
        id: "two_colors",
        title: "Два кольори",
        cover_image: "images/bilash.jpg",
        price: 150,
      },
      {
        id: "my_sweet_and_tender_beast",
        title: "Вальс з к/ф «Мій ласкавий та ніжний звір»",
        cover_image: "images/doga.jpg",
        price: 150,
      },
    ],
  },

  the_song_will_be_between_us: {
    id: "the_song_will_be_between_us",
    title: "Пісня буде поміж нас",
    cover_image: "images/ivasiuk_2.jpg",
    description:
      "Володимир Івасюк написав композицію «Пісня буде поміж нас» ще у 1971 році.",
    youtube_id: "uQqXVluAFrg",
    price: 150,
    related_songs: [
      {
        id: "i_love_only_you",
        title: "Я люблю тільки тебе",
        cover_image: "images/ponomaryov.jpg",
        price: 150,
      },
      {
        id: "red_rue",
        title: "Червона рута",
        cover_image: "images/ivasiuk.jpeg",
        price: 150,
      },
      {
        id: "moment",
        title: "Мить",
        cover_image: "images/vakarchuk_3.jpeg",
        price: 150,
      },
    ],
  },

  a_whole_new_world: {
    id: "a_whole_new_world",
    title: "A whole new world",
    cover_image: "images/menken.jpeg",
    description:
      "A Whole New World — ключова пісня класичного анімаційного художнього фільму Дісней «Аладдін» 1992 року, яка була написана Аланом Менкеном на слова Тіма Райса.",
    youtube_id: "aW7s6mDXJOg",
    price: 150,
    related_songs: [
      {
        id: "draw_me_a_night",
        title: "Намалюй мені ніч",
        cover_image: "images/skoryk.jpg",
        price: 150,
      },
      {
        id: "moment",
        title: "Мить",
        cover_image: "images/vakarchuk_3.jpeg",
        price: 150,
      },
      {
        id: "voila",
        title: "Voilà",
        cover_image: "images/pravi.jpg",
        price: 150,
      },
    ],
  },

  champagne_eyes: {
    id: "champagne_eyes",
    title: "Шампанські очі",
    cover_image: "images/pianoboy.jpg",
    description:
      "Композицію «Шампанські очі» виконував Кузьма Скрябін. Нещодавно у виконанні Pianoboy вона зазвучала новими кольорами.",
    youtube_id: "K_0iXzOgCdw",
    price: 150,
    related_songs: [
      {
        id: "people_are_like_ships",
        title: "Люди, як кораблі",
        cover_image: "images/skriabin.jpg",
        price: 150,
      },
      {
        id: "no_promises_no_forgivness",
        title: "Ні обіцянок, ні пробачень",
        cover_image: "images/pavlik.jpg",
        price: 150,
      },
      {
        id: "i_love_only_you",
        title: "Я люблю тільки тебе",
        cover_image: "images/ponomaryov.jpg",
        price: 150,
      },
    ],
  },

  no_promises_no_forgivness: {
    id: "no_promises_no_forgivness",
    title: "Ні обіцянок, ні пробачень",
    cover_image: "images/pavlik.jpg",
    description:
      "Пісня «Ні обіцянок, ні пробачень» стала справжнім шлягером, який і сьогодні співають мільйони українців, а Віктор Павлік першого ранку після публікації прокинувся відомим виконавцем.",
    youtube_id: "yYpyEWAwm9c",
    price: 150,
    related_songs: [
      {
        id: "champagne_eyes",
        title: "Шампанські очі",
        cover_image: "images/pianoboy.jpg",
        price: 150,
      },
      {
        id: "moment",
        title: "Мить",
        cover_image: "images/vakarchuk_3.jpeg",
        price: 150,
      },
      {
        id: "the_song_will_be_between_us",
        title: "Пісня буде поміж нас",
        cover_image: "images/ivasiuk_2.jpg",
        price: 150,
      },
    ],
  },

  i_love_only_you: {
    id: "i_love_only_you",
    title: "Я люблю тільки тебе",
    cover_image: "images/ponomaryov.jpg",
    description: "«Я люблю тільки тебе» («Варто чи ні») | Олександр Пономарьов",
    youtube_id: "zR2LD0KuhEk",
    price: 150,
    related_songs: [
      {
        id: "champagne_eyes",
        title: "Шампанські очі",
        cover_image: "images/pianoboy.jpg",
        price: 150,
      },
      {
        id: "the_song_will_be_between_us",
        title: "Пісня буде поміж нас",
        cover_image: "images/ivasiuk_2.jpg",
        price: 150,
      },
      {
        id: "a_whole_new_world",
        title: "A whole new world",
        cover_image: "images/menken.jpeg",
        price: 150,
      },
    ],
  },

  draw_me_a_night: {
    id: "draw_me_a_night",
    title: "Намалюй мені ніч",
    cover_image: "images/skoryk.jpg",
    description:
      "«Намалюй мені ніч» була написана 1962 року. Автор слів — Микола Петренко, композитор — Мирослав Скорик.",
    youtube_id: "n4TTcU5464k",
    price: 150,
    related_songs: [
      {
        id: "by_the_black_sea",
        title: "Край Чорного моря",
        cover_image: "images/utiosov.jpg",
        price: 150,
      },
      {
        id: "i_love_only_you",
        title: "Я люблю тільки тебе",
        cover_image: "images/ponomaryov.jpg",
        price: 150,
      },
      {
        id: "a_whole_new_world",
        title: "A whole new world",
        cover_image: "images/menken.jpeg",
        price: 150,
      },
    ],
  },

  moment: {
    id: "moment",
    title: "Мить",
    cover_image: "images/vakarchuk_3.jpeg",
    description:
      "«Мить» — пісня гурту Океан Ельзи, що була представлена 4 грудня 2015 року. Входить до альбому «Без меж».",
    youtube_id: "1ZFmGHmQ7EM",
    price: 150,
    related_songs: [
      {
        id: "champagne_eyes",
        title: "Шампанські очі",
        cover_image: "images/pianoboy.jpg",
        price: 150,
      },
      {
        id: "draw_me_a_night",
        title: "Намалюй мені ніч",
        cover_image: "images/skoryk.jpg",
        price: 150,
      },
      {
        id: "the_song_will_be_between_us",
        title: "Пісня буде поміж нас",
        cover_image: "images/ivasiuk_2.jpg",
        price: 150,
      },
    ],
  },

  the_little_night: {
    id: "the_little_night",
    title: "Ніченька",
    cover_image: "images/tina_karol_.jpg",
    description: "Відома пісня Тіни Кароль",
    youtube_id: "oXu2yJkqCUM",
    price: 150,
    related_songs: [
      {
        id: "voila",
        title: "Voilà",
        cover_image: "images/pravi.jpg",
        price: 150,
      },
      {
        id: "chornobryvtsi",
        title: "Чорнобривці",
        cover_image: "images/vermenych.png",
        price: 150,
      },
      {
        id: "in_the_line_of_fire",
        title: "На лінії вогню",
        cover_image: "images/vakarchuk_4.jpeg",
        price: 150,
      },
    ],
  },

  voila: {
    id: "voila",
    title: "Voilà",
    cover_image: "images/pravi.jpg",
    description: "«Voilà» | Barbara Pravi | Eurovision Song Contest 2021",
    youtube_id: "aGz5ZeqBZYY",
    price: 150,
    related_songs: [
      {
        id: "the_little_night",
        title: "Ніченька",
        cover_image: "images/tina_karol_.jpg",
        price: 150,
      },
      {
        id: "nocturne",
        title: "Ноктюрн",
        cover_image: "images/babajanyan.jpg",
        price: 150,
      },
      {
        id: "to_the_watchmen",
        title: "Вахтерам",
        cover_image: "images/hlyvniuk.jpg",
        price: 150,
      },
    ],
  },

  to_the_watchmen: {
    id: "to_the_watchmen",
    title: "Вахтерам",
    cover_image: "images/hlyvniuk.jpg",
    description: "Пісня українського гурту Бумбокс.",
    youtube_id: "nfco4CSOZGA",
    price: 150,
    related_songs: [
      {
        id: "the_little_night",
        title: "Ніченька",
        cover_image: "images/tina_karol_.jpg",
        price: 150,
      },
      {
        id: "in_the_line_of_fire",
        title: "На лінії вогню",
        cover_image: "images/vakarchuk_4.jpeg",
        price: 150,
      },
      {
        id: "independence",
        title: "Незалежність",
        cover_image: "images/vakarchuk_5.jpeg",
        price: 150,
      },
    ],
  },

  chornobryvtsi: {
    id: "chornobryvtsi",
    title: "Чорнобривці",
    cover_image: "images/vermenych.png",
    description:
      "«Чорнобривці» — популярна українська пісня. Музика Володимира Верменича. Слова Миколи Сингаївського. Відома у виконанні Костянтина Огнєвого та Дмитра Гнатюка.",
    youtube_id: "N2a2CwDv37M",
    price: 150,
    related_songs: [
      {
        id: "the_little_night",
        title: "Ніченька",
        cover_image: "images/tina_karol_.jpg",
        price: 150,
      },
      {
        id: "nocturne",
        title: "Ноктюрн",
        cover_image: "images/babajanyan.jpg",
        price: 150,
      },
      {
        id: "in_the_line_of_fire",
        title: "На лінії вогню",
        cover_image: "images/vakarchuk_4.jpeg",
        price: 150,
      },
    ],
  },

  nocturne: {
    id: "nocturne",
    title: "Ноктюрн",
    cover_image: "images/babajanyan.jpg",
    description:
      "Цей ноктюрн — одна з найвідоміших пісень, написаних у співавторстві композитора Арно Бабаджаняна та поета Роберта Рождественського. ",
    youtube_id: "FA6StXEwfVU",
    price: 150,
    related_songs: [
      {
        id: "voila",
        title: "Voilà",
        cover_image: "images/pravi.jpg",
        price: 150,
      },
      {
        id: "chornobryvtsi",
        title: "Чорнобривці",
        cover_image: "images/vermenych.png",
        price: 150,
      },
      {
        id: "independence",
        title: "Незалежність",
        cover_image: "images/vakarchuk_5.jpeg",
        price: 150,
      },
    ],
  },

  in_the_line_of_fire: {
    id: "in_the_line_of_fire",
    title: "На лінії вогню",
    cover_image: "images/vakarchuk_4.jpeg",
    description: "На лінії вогню | Океан Ельзи",
    youtube_id: "77ad-qO3kSk",
    price: 150,
    related_songs: [
      {
        id: "independence",
        title: "Незалежність",
        cover_image: "images/vakarchuk_5.jpeg",
        price: 150,
      },
      {
        id: "moment",
        title: "Мить",
        cover_image: "images/vakarchuk_3.jpeg",
        price: 150,
      },
      {
        id: "the_little_night",
        title: "Ніченька",
        cover_image: "images/tina_karol_.jpg",
        price: 150,
      },
    ],
  },

  independence: {
    id: "independence",
    title: "Незалежність",
    cover_image: "images/vakarchuk_5.jpeg",
    description:
      "«Океан Ельзи» — українська рок-група. Створена 12 жовтня 1994 року у Львові. Лідером і вокалістом групи є Святослав Вакарчук. Пісня «Незалежність» входить в альбом «Земля»",
    youtube_id: "Q9UpB7TWSyw",
    price: 150,
    related_songs: [
      {
        id: "in_the_line_of_fire",
        title: "На лінії вогню",
        cover_image: "images/vakarchuk_4.jpeg",
        price: 150,
      },
      {
        id: "nocturne",
        title: "Ноктюрн",
        cover_image: "images/babajanyan.jpg",
        price: 150,
      },
      {
        id: "to_the_watchmen",
        title: "Вахтерам",
        cover_image: "images/hlyvniuk.jpg",
        price: 150,
      },
    ],
  },

  dont_ask: {
    id: "dont_ask",
    title: "Не питай",
    cover_image: "images/vakarchuk_6.jpeg",
    description: "«Не питай» | Океан Ельзи",
    youtube_id: "4E-SQk86C7w",
    price: 150,
    related_songs: [
      {
        id: "without_you",
        title: "Без тебе",
        cover_image: "images/vakarchuk_7.jpeg",
        price: 150,
      },
      {
        id: "in_the_line_of_fire",
        title: "На лінії вогню",
        cover_image: "images/vakarchuk_4.jpeg",
        price: 150,
      },
      {
        id: "independence",
        title: "Незалежність",
        cover_image: "images/vakarchuk_5.jpeg",
        price: 150,
      },
    ],
  },

  marichka: {
    id: "marichka",
    title: "Марічка",
    cover_image: "images/sabadash.jpg",
    description: "Марічка | Музика Степана Сабадаша, слова Михайла Ткача.",
    youtube_id: "566d8Cmpau8",
    price: 150,
    related_songs: [
      {
        id: "stozhary",
        title: "Стожари",
        cover_image: "images/yaremchuk.jpg",
        price: 150,
      },
      {
        id: "two_colors",
        title: "Два кольори",
        cover_image: "images/bilash.jpg",
        price: 150,
      },
      {
        id: "the_song_will_be_between_us",
        title: "Пісня буде поміж нас",
        cover_image: "images/ivasiuk_2.jpg",
        price: 150,
      },
    ],
  },

  without_you: {
    id: "without_you",
    title: "Без тебе",
    cover_image: "images/vakarchuk_7.jpeg",
    description: "Без тебе | Океан Ельзи",
    youtube_id: "dWDsJiwCXWk",
    price: 150,
    related_songs: [
      {
        id: "dont_ask",
        title: "Не питай",
        cover_image: "images/vakarchuk_6.jpeg",
        price: 150,
      },
      {
        id: "moment",
        title: "Мить",
        cover_image: "images/vakarchuk_3.jpeg",
        price: 150,
      },
      {
        id: "in_the_line_of_fire",
        title: "На лінії вогню",
        cover_image: "images/vakarchuk_4.jpeg",
        price: 150,
      },
    ],
  },

  stozhary: {
    id: "stozhary",
    title: "Стожари",
    cover_image: "images/yaremchuk.jpg",
    description:
      "Пісня «Стожари» стала однією з перлин у репертуарі відомого українського співака Назарія Яремчука. Композитор Павло Дворський, автор слів Володимир Кудрявцев",
    youtube_id: "J0lVB5Uam0Y",
    price: 150,
    related_songs: [
      {
        id: "marichka",
        title: "Марічка",
        cover_image: "images/sabadash.jpg",
        price: 150,
      },
      {
        id: "two_colors",
        title: "Два кольори",
        cover_image: "images/bilash.jpg",
        price: 150,
      },
      {
        id: "the_song_will_be_between_us",
        title: "Пісня буде поміж нас",
        cover_image: "images/ivasiuk_2.jpg",
        price: 150,
      },
    ],
  },

  cheap_dramas: {
    id: "cheap_dramas",
    title: "Дешеві драми",
    cover_image: "images/kaplan.jpg",
    description: "Дешеві драми | Валентин Стрикало",
    youtube_id: "CxnqxC4GtUE",
    price: 150,
    related_songs: [
      {
        id: "so_warm",
        title: "Так гріє",
        cover_image: "images/kaplan_2.jpg",
        price: 150,
      },
      {
        id: "two_colors",
        title: "Два кольори",
        cover_image: "images/bilash.jpg",
        price: 150,
      },
      {
        id: "marichka",
        title: "Марічка",
        cover_image: "images/sabadash.jpg",
        price: 150,
      },
    ],
  },

  so_warm: {
    id: "so_warm",
    title: "Так гріє",
    cover_image: "images/kaplan_2.jpg",
    description: "Так гріє | Валентин Стрикало",
    youtube_id: "R_zSxDOM-RI",
    price: 150,
    related_songs: [
      {
        id: "cheap_dramas",
        title: "Дешеві драми",
        cover_image: "images/kaplan.jpg",
        price: 150,
      },
      {
        id: "dont_ask",
        title: "Не питай",
        cover_image: "images/vakarchuk_6.jpeg",
        price: 150,
      },
      {
        id: "moment",
        title: "Мить",
        cover_image: "images/vakarchuk_3.jpeg",
        price: 150,
      },
    ],
  },

  rustem: {
    id: "rustem",
    title: "Рустем",
    cover_image: "images/kaplan_3.jpg",
    description: "Рустем | Валентин Стрикало.",
    youtube_id: "lkCFkYsFQ2g",
    price: 150,
    related_songs: [
      {
        id: "seryozha",
        title: "Серьожа",
        cover_image: "images/kaplan_4.jpg",
        price: 150,
      },
      {
        id: "bye",
        title: "Бувайте",
        cover_image: "images/kaplan_5.jpg",
        price: 150,
      },
      {
        id: "funk",
        title: "Фанк",
        cover_image: "images/kaplan_6.jpg",
        price: 150,
      },
    ],
  },

  seryozha: {
    id: "seryozha",
    title: "Серьожа",
    cover_image: "images/kaplan_4.jpg",
    description: "Серьожа | Валентин Стрикало",
    youtube_id: "Wf1LPYgByRo",
    price: 150,
    related_songs: [
      {
        id: "rustem",
        title: "Рустем",
        cover_image: "images/kaplan_3.jpg",
        price: 150,
      },
      {
        id: "bye",
        title: "Бувайте",
        cover_image: "images/kaplan_5.jpg",
        price: 150,
      },
      {
        id: "cayenne",
        title: "Кайен",
        cover_image: "images/kaplan_8.jpg",
        price: 150,
      },
    ],
  },

  bye: {
    id: "bye",
    title: "Бувайте",
    cover_image: "images/kaplan_5.jpg",
    description: "Бувайте | Юрій Каплан",
    youtube_id: "cmaarbenKg4",
    price: 150,
    related_songs: [
      {
        id: "rustem",
        title: "Рустем",
        cover_image: "images/kaplan_3.jpg",
        price: 150,
      },
      {
        id: "funk",
        title: "Фанк",
        cover_image: "images/kaplan_6.jpg",
        price: 150,
      },
      {
        id: "burn",
        title: "Палай",
        cover_image: "images/kaplan_7.jpg",
        price: 150,
      },
    ],
  },

  funk: {
    id: "funk",
    title: "Фанк",
    cover_image: "images/kaplan_6.jpg",
    description: "Фанк | Валентин Стрикало.",
    youtube_id: "OQe6l9AmL7Q",
    price: 150,
    related_songs: [
      {
        id: "rustem",
        title: "Рустем",
        cover_image: "images/kaplan_3.jpg",
        price: 150,
      },
      {
        id: "bye",
        title: "Бувайте",
        cover_image: "images/kaplan_5.jpg",
        price: 150,
      },
      {
        id: "burn",
        title: "Палай",
        cover_image: "images/kaplan_7.jpg",
        price: 150,
      },
    ],
  },

  burn: {
    id: "burn",
    title: "Палай",
    cover_image: "images/kaplan_7.jpg",
    description: "Палай | Валентин Стрикало",
    youtube_id: "s6WVOdM-sOY",
    price: 150,
    related_songs: [
      {
        id: "bye",
        title: "Бувайте",
        cover_image: "images/kaplan_5.jpg",
        price: 150,
      },
      {
        id: "funk",
        title: "Фанк",
        cover_image: "images/kaplan_6.jpg",
        price: 150,
      },
      {
        id: "cayenne",
        title: "Кайен",
        cover_image: "images/kaplan_8.jpg",
        price: 150,
      },
    ],
  },

  cayenne: {
    id: "cayenne",
    title: "Кайен",
    cover_image: "images/kaplan_8.jpg",
    description: "Кайен | Валентин Стрикало",
    youtube_id: "_nM-bijWqBE",
    price: 150,
    related_songs: [
      {
        id: "seryozha",
        title: "Серьожа",
        cover_image: "images/kaplan_4.jpg",
        price: 150,
      },
      {
        id: "burn",
        title: "Палай",
        cover_image: "images/kaplan_7.jpg",
        price: 150,
      },
      {
        id: "if_there_will_be_snow",
        title: "Якщо буде сніг",
        cover_image: "images/kaplan_9.jpg",
        price: 150,
      },
    ],
  },

  if_there_will_be_snow: {
    id: "if_there_will_be_snow",
    title: "Якщо буде сніг",
    cover_image: "images/kaplan_9.jpg",
    description: "Якщо буде сніг | Валентин Стрикало (Юрій Каплан)",
    youtube_id: "dAIKBJnxiuk",
    price: 150,
    related_songs: [
      {
        id: "cayenne",
        title: "Кайен",
        cover_image: "images/kaplan_8.jpg",
        price: 150,
      },
      {
        id: "so_warm",
        title: "Так гріє",
        cover_image: "images/kaplan_2.jpg",
        price: 150,
      },
      {
        id: "cheap_dramas",
        title: "Дешеві драми",
        cover_image: "images/kaplan.jpg",
        price: 150,
      },
    ],
  },
  our_summer: {
    id: "our_summer",
    title: "Наше літо",
    cover_image: "images/kaplan_10.jpg",
    description: "Наше літо | Валентин Стрикало",
    youtube_id: "DIioC2OvleI",
    price: 150,
    related_songs: [
      {
        id: "if_there_will_be_snow",
        title: "Якщо буде сніг",
        cover_image: "images/kaplan_9.jpg",
        price: 150,
      },
      {
        id: "so_warm",
        title: "Так гріє",
        cover_image: "images/kaplan_2.jpg",
        price: 150,
      },
      {
        id: "rustem",
        title: "Рустем",
        cover_image: "images/kaplan_3.jpg",
        price: 150,
      },
    ],
  },

  snow: {
    id: "snow",
    title: "Сніг",
    cover_image: "images/bilyk.jpg",
    description: "Сніг | Ірина Білик",
    youtube_id: "luhnmQAXdDI",
    price: 150,
    related_songs: [
      {
        id: "if_there_will_be_snow",
        title: "Якщо буде сніг",
        cover_image: "images/kaplan_9.jpg",
        price: 150,
      },
      {
        id: "i_love_only_you",
        title: "Я люблю тільки тебе",
        cover_image: "images/ponomaryov.jpg",
        price: 150,
      },
      {
        id: "by_the_poplar",
        title: "Біля тополі",
        cover_image: "images/shumei.jpg",
        price: 150,
      },
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const songId = urlParams.get("id");

  const notFound = document.getElementById("song-not-found");
  const sheetMain = document.querySelector(".sheet-main");
  const relatedSection = document.querySelector(".related-songs");

  if (!songId || !songsData[songId]) {
    // Показуємо повідомлення
    notFound.style.display = "block";

    // Ховаємо всі інші блоки
    if (sheetMain) sheetMain.style.display = "none";
    if (relatedSection) relatedSection.style.display = "none";

    document.getElementById("song-title").textContent = "Пісню не знайдено";

    return;
  }

  const song = songsData[songId];

  // Підстановка в DOM
  document.getElementById("song-title").textContent = song.title;
  document.getElementById("song-description").textContent =
    song.description || "";
  document.getElementById("song-price").textContent = song.price + " грн";
  document.getElementById(
    "youtube-video"
  ).src = `https://www.youtube-nocookie.com/embed/${song.youtube_id}?showinfo=0&rel=0&modestbranding=1`;

  // Блок збірки нот
  const collectionBlock = document.getElementById("sheet-collection");
  if (song.sheet_music_link) {
    collectionBlock.innerHTML = `<a href="${song.sheet_music_link}">Переглянути збірку нот, в якій є ця пісня</a>`;
  } else {
    collectionBlock.style.display = "none";
  }

  // Секція "Вам також може сподобатися"
  const relatedContainer = document.querySelector(".related-cards");
  relatedContainer.innerHTML = ""; // очищаємо перед додаванням
  song.related_songs.forEach((rel) => {
    const card = document.createElement("div");
    card.className = "sheet-card";
    card.innerHTML = `
      <a href="sheet.html?id=${encodeURIComponent(rel.id)}">
        <img src="${rel.cover_image}" alt="${rel.title}">
        <h3>${rel.title}</h3>
        <p>${rel.price} грн</p>
      </a>
    `;
    relatedContainer.appendChild(card);
  });

  const addBtn = document.querySelector(".add-to-cart-btn");

  if (addBtn) {
    const songData = {
      id: song.id,
      title: song.title,
      price: Number(song.price),
      cover_image: song.cover_image,
    };

    // Перевірка: якщо пісня вже в кошику, змінюємо текст кнопки
    if (getCart().some((item) => item.id === song.id)) {
      addBtn.textContent = "Перейти до кошика";
      addBtn.dataset.added = "true";
    }

    addBtn.addEventListener("click", () => {
      addToCart(songData, addBtn); // передаємо кнопку
    });
  }
  const dropdowns = document.querySelectorAll(".dropdown-wrapper");

  dropdowns.forEach((wrapper) => {
    const toggle = wrapper.querySelector(".dropdown-toggle");
    const menu = wrapper.querySelector(".dropdown-menu");

    toggle.addEventListener("click", (e) => {
      e.stopPropagation(); // щоб клік не спрацьовував на документ
      const isVisible = menu.style.display === "flex";
      menu.style.display = isVisible ? "none" : "flex";
    });

    // закриття при кліку поза меню
    document.addEventListener("click", () => {
      menu.style.display = "none";
    });
  });
});
function fixTextHeight() {
  const songDesc = document.querySelector("#song-description");
  const lineHeight = parseFloat(getComputedStyle(songDesc).lineHeight);
  const minLines = 6;
  const minHeight = lineHeight * minLines;
  songDesc.style.minHeight = minHeight + "px";
}

window.addEventListener("load", fixTextHeight);
window.addEventListener("resize", fixTextHeight);
// Бургер-меню (делегування, щоб працювало на динамічних сторінках)
document.body.addEventListener("click", (e) => {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("mainNav");
  if (!burger || !nav) return;

  // клік на бургер
  if (e.target.closest("#burger")) {
    burger.classList.toggle("active");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  }

  // закриття dropdown меню при кліку поза ним
  document.querySelectorAll(".dropdown-menu").forEach((menu) => {
    if (!e.target.closest(".dropdown-wrapper")) {
      menu.style.display = "none";
    }
  });
});
