import type { InstagramPost } from '../types/instagram';

export const mockInstagramPosts: InstagramPost[] = [
  {
    id: 'ig_001',
    caption:
      '🔥 ¡Qué satisfacción satisfacción ver la casa llena este domingo! Dios sigue añadiendo vidas a su iglesia. Gracias por ser parte de esta familia. #SomosIglesia #Medellín #IglesiaCreciendo',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos1/1080/1080',
    permalink: 'https://www.instagram.com/p/somos001/',
    timestamp: '2026-02-14T10:30:00-05:00',
    like_count: 234,
    comments_count: 18,
  },
  {
    id: 'ig_002',
    caption:
      '"Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos." Mateo 18:20\n\nNuestros grupos de vida siguen multiplicándose por toda la ciudad. ¿Ya te uniste a uno? Escríbenos para más info 👇',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos2/1080/1080',
    permalink: 'https://www.instagram.com/p/somos002/',
    timestamp: '2026-02-13T18:00:00-05:00',
    like_count: 189,
    comments_count: 27,
  },
  {
    id: 'ig_003',
    caption:
      '🎶 Noche de adoración este viernes 20 de febrero a las 7:00 PM. Ven con tu familia y amigos a vivir un tiempo especial en la presencia de Dios.\n\n📍 Sede El Poblado\n🕖 7:00 PM\n\n¡Te esperamos!',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos3/1080/1080',
    permalink: 'https://www.instagram.com/p/somos003/',
    timestamp: '2026-02-12T14:00:00-05:00',
    like_count: 312,
    comments_count: 42,
  },
  {
    id: 'ig_004',
    caption:
      'Revive los mejores momentos de nuestro retiro de jóvenes "Encendidos" 🏕️ Fue un fin de semana inolvidable donde muchas vidas fueron transformadas. ¡Gloria a Dios!',
    media_type: 'CAROUSEL_ALBUM',
    media_url: 'https://picsum.photos/seed/somos4/1080/1080',
    permalink: 'https://www.instagram.com/p/somos004/',
    timestamp: '2026-02-11T20:15:00-05:00',
    like_count: 456,
    comments_count: 53,
    children: [
      {
        id: 'ig_004_child_1',
        media_type: 'IMAGE',
        media_url: 'https://picsum.photos/seed/somos4a/1080/1080',
      },
      {
        id: 'ig_004_child_2',
        media_type: 'IMAGE',
        media_url: 'https://picsum.photos/seed/somos4b/1080/1080',
      },
      {
        id: 'ig_004_child_3',
        media_type: 'IMAGE',
        media_url: 'https://picsum.photos/seed/somos4c/1080/1080',
      },
      {
        id: 'ig_004_child_4',
        media_type: 'VIDEO',
        media_url: 'https://picsum.photos/seed/somos4d/1080/1080',
        thumbnail_url: 'https://picsum.photos/seed/somos4d_thumb/1080/1080',
      },
    ],
  },
  {
    id: 'ig_005',
    caption:
      '📖 Serie de enseñanza: "Raíces Profundas"\n\nEste miércoles el Pastor Andrés nos compartió sobre la importancia de estar arraigados en la Palabra. Si te lo perdiste, puedes verlo completo en nuestro canal de YouTube.',
    media_type: 'VIDEO',
    media_url: 'https://picsum.photos/seed/somos5/1080/1080',
    thumbnail_url: 'https://picsum.photos/seed/somos5_thumb/1080/1080',
    permalink: 'https://www.instagram.com/p/somos005/',
    timestamp: '2026-02-10T09:00:00-05:00',
    like_count: 178,
    comments_count: 15,
  },
  {
    id: 'ig_006',
    caption:
      '¡Feliz inicio de semana, familia! 💪\n\nRecuerda: "Todo lo puedo en Cristo que me fortalece." Filipenses 4:13\n\nQue esta semana esté llena de la gracia y el favor de Dios sobre tu vida. #LunesConPropósito',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos6/1080/1080',
    permalink: 'https://www.instagram.com/p/somos006/',
    timestamp: '2026-02-09T07:00:00-05:00',
    like_count: 267,
    comments_count: 12,
  },
  {
    id: 'ig_007',
    caption:
      'Nuestro equipo de voluntarios en acción 🙌 Este sábado llevamos mercados y esperanza a 50 familias del barrio La Sierra. Somos las manos y los pies de Jesús en nuestra ciudad.\n\n¿Quieres ser parte del equipo de impacto social? Inscríbete en el link de nuestra bio.',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos7/1080/1080',
    permalink: 'https://www.instagram.com/p/somos007/',
    timestamp: '2026-02-08T16:45:00-05:00',
    like_count: 521,
    comments_count: 67,
  },
  {
    id: 'ig_008',
    caption:
      '🎤 Escucha un fragmento de la alabanza del domingo pasado. Nuestro equipo de worship dando todo en la presencia de Dios. ¡Qué momento tan poderoso!\n\n#Worship #Adoración #SomosIglesia',
    media_type: 'VIDEO',
    media_url: 'https://picsum.photos/seed/somos8/1080/1080',
    thumbnail_url: 'https://picsum.photos/seed/somos8_thumb/1080/1080',
    permalink: 'https://www.instagram.com/p/somos008/',
    timestamp: '2026-02-07T12:30:00-05:00',
    like_count: 398,
    comments_count: 31,
  },
  {
    id: 'ig_009',
    caption:
      '👶 ¡Dedicación de bebés!\n\nEste domingo tuvimos el privilegio de presentar ante Dios a 6 hermosos bebés. Oramos por cada una de estas familias para que críen a sus hijos en el camino del Señor.',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos9/1080/1080',
    permalink: 'https://www.instagram.com/p/somos009/',
    timestamp: '2026-02-06T11:00:00-05:00',
    like_count: 345,
    comments_count: 48,
  },
  {
    id: 'ig_010',
    caption:
      '📣 ¡BAUTIZOS! Domingo 22 de febrero\n\nSi ya tomaste la decisión de seguir a Jesús y quieres dar el paso del bautismo, inscríbete antes del 18 de febrero.\n\n🔗 Link en bio\n📲 O escríbenos al WhatsApp\n\n¡Celebremos juntos lo que Dios está haciendo!',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos10/1080/1080',
    permalink: 'https://www.instagram.com/p/somos010/',
    timestamp: '2026-02-05T13:00:00-05:00',
    like_count: 287,
    comments_count: 35,
  },
  {
    id: 'ig_011',
    caption:
      'Así vivimos nuestra conferencia "Somos Uno" 🤝 Tres días de comunidad, enseñanza y adoración con invitados especiales de toda Latinoamérica. ¡Gracias a todos los que asistieron y a nuestros increíbles voluntarios!',
    media_type: 'CAROUSEL_ALBUM',
    media_url: 'https://picsum.photos/seed/somos11/1080/1080',
    permalink: 'https://www.instagram.com/p/somos011/',
    timestamp: '2026-02-04T19:00:00-05:00',
    like_count: 612,
    comments_count: 74,
    children: [
      {
        id: 'ig_011_child_1',
        media_type: 'IMAGE',
        media_url: 'https://picsum.photos/seed/somos11a/1080/1080',
      },
      {
        id: 'ig_011_child_2',
        media_type: 'IMAGE',
        media_url: 'https://picsum.photos/seed/somos11b/1080/1080',
      },
      {
        id: 'ig_011_child_3',
        media_type: 'IMAGE',
        media_url: 'https://picsum.photos/seed/somos11c/1080/1080',
      },
      {
        id: 'ig_011_child_4',
        media_type: 'IMAGE',
        media_url: 'https://picsum.photos/seed/somos11d/1080/1080',
      },
      {
        id: 'ig_011_child_5',
        media_type: 'VIDEO',
        media_url: 'https://picsum.photos/seed/somos11e/1080/1080',
        thumbnail_url: 'https://picsum.photos/seed/somos11e_thumb/1080/1080',
      },
    ],
  },
  {
    id: 'ig_012',
    caption:
      '☕ Café + Palabra = el mejor inicio de semana.\n\nTodos los martes a las 6:30 AM nos reunimos para un devocional antes de arrancar el día. No importa si eres madrugador o no, ¡vale la pena!\n\n📍 Café Velvet, Vía Primavera\n\n#CaféConDios #DevocionalMatutino',
    media_type: 'IMAGE',
    media_url: 'https://picsum.photos/seed/somos12/1080/1080',
    permalink: 'https://www.instagram.com/p/somos012/',
    timestamp: '2026-02-03T06:30:00-05:00',
    like_count: 198,
    comments_count: 22,
  },
];
