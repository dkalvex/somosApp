import type { ChurchInfo } from '../types/church';

export const mockChurchInfo: ChurchInfo = {
  name: 'Somos Iglesia Medellín',
  mission:
    'Somos una comunidad de fe comprometida con transformar vidas a través del amor de Cristo, formando discípulos que impacten cada esfera de la sociedad en Medellín y más allá.',
  missionEn:
    'We are a faith community committed to transforming lives through the love of Christ, making disciples who impact every sphere of society in Medellín and beyond.',
  vision:
    'Ser una iglesia relevante y multigeneracional que refleje el reino de Dios en la ciudad de Medellín, levantando una generación apasionada por Jesús que lleve esperanza a Colombia y las naciones.',
  visionEn:
    'To be a relevant, multigenerational church that reflects the kingdom of God in the city of Medellín, raising a generation passionate for Jesus that brings hope to Colombia and the nations.',
  serviceTimes: [
    {
      id: 'st-1',
      day: 'Domingo',
      dayEn: 'Sunday',
      time: '9:00 AM',
      name: 'Servicio Dominical - Primera Sesión',
      nameEn: 'Sunday Service - First Session',
      description:
        'Nuestro servicio principal de la mañana con adoración, predicación y ministerio para toda la familia. Contamos con iglesia de niños (Somos Kids) para edades de 0 a 12 años.',
      descriptionEn:
        'Our main morning service with worship, preaching, and ministry for the whole family. We have children\'s church (Somos Kids) for ages 0 to 12.',
    },
    {
      id: 'st-2',
      day: 'Domingo',
      dayEn: 'Sunday',
      time: '5:00 PM',
      name: 'Servicio Dominical - Segunda Sesión',
      nameEn: 'Sunday Service - Second Session',
      description:
        'Servicio de la tarde con el mismo mensaje y adoración. Ideal para quienes no pueden asistir en la mañana. También contamos con Somos Kids en este horario.',
      descriptionEn:
        'Afternoon service with the same message and worship. Ideal for those who cannot attend in the morning. Somos Kids is also available at this time.',
    },
    {
      id: 'st-3',
      day: 'Miércoles',
      dayEn: 'Wednesday',
      time: '7:00 PM',
      name: 'Estudio Bíblico - Raíces',
      nameEn: 'Bible Study - Roots',
      description:
        'Noche de enseñanza bíblica profunda y grupos de discusión. Un espacio para crecer en el conocimiento de la Palabra y fortalecer nuestra fe.',
      descriptionEn:
        'A night of deep biblical teaching and discussion groups. A space to grow in the knowledge of the Word and strengthen our faith.',
    },
  ],
  location: {
    name: 'Somos Iglesia Medellín',
    address: 'Cra. 43A #16A Sur-47, El Poblado, Medellín, Antioquia, Colombia',
    city: 'Medellín',
    latitude: 6.2086,
    longitude: -75.5659,
    phone: '+57 604 123 4567',
    email: 'info@somosiglesiamedellin.com',
    website: 'https://www.somosiglesiamedellin.com',
  },
  leaders: [
    {
      id: 'leader-1',
      name: 'Andrés Salazar',
      role: 'Pastor Principal',
      roleEn: 'Lead Pastor',
      bio: 'El Pastor Andrés fundó Somos Iglesia en 2015 junto a su esposa Carolina. Con más de 18 años de ministerio, su pasión es formar discípulos y ver vidas transformadas por el evangelio. Es graduado en Teología del Seminario Bíblico de Colombia.',
      bioEn: 'Pastor Andrés founded Somos Iglesia in 2015 with his wife Carolina. With over 18 years of ministry, his passion is making disciples and seeing lives transformed by the gospel. He holds a degree in Theology from the Biblical Seminary of Colombia.',
      imageUrl: 'https://picsum.photos/seed/leader1/400/400',
      isPastor: true,
    },
    {
      id: 'leader-2',
      name: 'Carolina Mejía de Salazar',
      role: 'Pastora',
      roleEn: 'Pastor',
      bio: 'La Pastora Carolina lidera el ministerio de mujeres "Valientes" y co-pastorea junto a su esposo Andrés. Es consejera familiar certificada y tiene una pasión especial por el acompañamiento pastoral y la restauración de familias.',
      bioEn: 'Pastor Carolina leads the women\'s ministry "Valientes" and co-pastors alongside her husband Andrés. She is a certified family counselor with a special passion for pastoral care and family restoration.',
      imageUrl: 'https://picsum.photos/seed/leader2/400/400',
      isPastor: true,
    },
    {
      id: 'leader-3',
      name: 'Santiago Restrepo',
      role: 'Líder de Jóvenes',
      roleEn: 'Youth Leader',
      bio: 'Santiago lidera el ministerio de jóvenes "Generación Somos" desde 2020. Con su energía y creatividad, ha logrado conectar a cientos de jóvenes de Medellín con el propósito de Dios para sus vidas. También es músico y parte del equipo de worship.',
      bioEn: 'Santiago has led the youth ministry "Generación Somos" since 2020. With his energy and creativity, he has connected hundreds of young people in Medellín with God\'s purpose for their lives. He is also a musician and part of the worship team.',
      imageUrl: 'https://picsum.photos/seed/leader3/400/400',
      isPastor: false,
    },
    {
      id: 'leader-4',
      name: 'Valentina Ochoa',
      role: 'Líder de Grupos de Vida',
      roleEn: 'Life Groups Leader',
      bio: 'Valentina coordina la red de más de 40 grupos de vida distribuidos por toda la ciudad. Su corazón es que cada persona que llegue a Somos Iglesia encuentre una familia espiritual donde crecer y ser acompañado en su caminar con Cristo.',
      bioEn: 'Valentina coordinates the network of over 40 life groups distributed throughout the city. Her heart is that every person who comes to Somos Iglesia finds a spiritual family where they can grow and be accompanied in their walk with Christ.',
      imageUrl: 'https://picsum.photos/seed/leader4/400/400',
      isPastor: false,
    },
  ],
  socialLinks: [
    {
      platform: 'instagram',
      url: 'https://www.instagram.com/somosiglesiamde',
      label: '@somosiglesiamde',
    },
    {
      platform: 'youtube',
      url: 'https://www.youtube.com/@somosiglesiamedellin',
      label: 'Somos Iglesia Medellín',
    },
    {
      platform: 'facebook',
      url: 'https://www.facebook.com/somosiglesiamedellin',
      label: 'Somos Iglesia Medellín',
    },
    {
      platform: 'tiktok',
      url: 'https://www.tiktok.com/@somosiglesiamde',
      label: '@somosiglesiamde',
    },
    {
      platform: 'website',
      url: 'https://www.somosiglesiamedellin.com',
      label: 'somosiglesiamedellin.com',
    },
  ],
};
