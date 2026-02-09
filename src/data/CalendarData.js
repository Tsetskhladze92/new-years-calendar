const calendarData = Array.from({ length: 31 }, (_, i) => {
  const day = i + 1;

  const baseData = {
    day,
    image: "",
    message: "",
    movie: "",
  };

  const specialDays = {
    1: {
      image: "https://ichoose.ph/blogs/wp-content/uploads/2019/12/How-to-Get-Ready-for-a-Christmas-Road-Trip-01.png",
      message: "Day 1: New dreams await you 🎁",
      movie: "https://adjaranets.to/filmebi/16890-samego-shoba-qartulad.html",
    },
    2: {
      image: "https://images.stockcake.com/public/8/e/3/8e3c27d0-ec1e-4dd2-9e2a-f8043bfaa0f2_large/cozy-fireplace-gathering-stockcake.jpg",
      message: "Day 2: Hot chocolate and a sweet day ☕☃️",
      movie: "https://adjaranets.to/filmebi/4006-marto-saxlshi-qartulad.html",
    },
    3: {
      image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_jKgNcDScg5CrUufLqpe4u2Z4evwLSUl3O6aSfCUvatglpPFbZ3eUMZInbs0EqMZa64hGsjSEpJGnA-kdHcYvE2kNns09D6f-Eqpuz1BzyKJb-701T53Cn1skEyay7tZ_nLFPd7Gf60Qg/s1600/christmas-miracle-fb.jpg",
      message: "Day 3: It's time for miracles ✨🌟",
      movie: "https://adjaranets.to/filmebi/16005-polaruli-eqspresi-qartulad.html",
    },
  };

  return specialDays[day] ? { ...baseData, ...specialDays[day] } : baseData;
});

export default calendarData;
