// Вы делаете главную страницу сайта. На ней есть несколько текстовых блоков, которые должны плавно «выплывать» снизу,
// когда пользователь докручивает до них. Также на странице есть тяжелое промо-видео.
// Чтобы экономить ресурсы процессора и батарею пользователя, видео должно автоматически запускаться (play),
// когда оно на экране, и ставиться на паузу (pause), когда пользователь его проскроллил.
// Сделайте длинную страницу (задайте секциям большую высоту через CSS, например min-height: 80vh),
// чтобы можно было скроллить.Разместите на странице 3-4 текстовых блока (секции).
// В середине страницы (например, между 2-й и 3-й секцией) вставьте видео-плеер
// (тег <video> с любым бесплатным коротким роликом из сети, обязательно с атрибутом muted, чтобы браузер не блокировал автоплей).
// Создайте один общий IntersectionObserver, который будет следить за всеми текстовыми секциями сразу.
// Изначально секции должны быть скрыты через CSS (например, opacity: 0 и transform: translateY(50px)).
// Как только секция пересекает экран (становится видимой хотя бы на 10-20%), добавьте ей CSS-класс (например, .visible),
// который плавно проявит её через transition.Важно: Как только секция один раз появилась,
// обсервер должен прекратить слежку за ней (unobserve), чтобы анимация не проигрывалась повторно при скролле вверх-вниз.
// Создайте второй IntersectionObserver специально для тега <video>.Настройте его так, чтобы он реагировал,
// только если видео видно в баундинг-боксе полностью или большей частью (например, threshold: 0.6).
// Если видео на экране — вызовите метод .play() у DOM-элемента видео (через useRef).
// Если видео ушло с экрана — вызовите метод .pause().В отличие от секций, за видео нужно следить постоянно (не отписываться),
// так как оно должно включаться и выключаться при каждом скролле.

import { useEffect, useRef, useState } from "react";

const App = () => {
  const videoRef = useRef(null);
  const [firstVisible, setFirstVisible] = useState(false);
  const [secondVisible, setSecondVisible] = useState(false);
  const [thirdVisible, setThirdVisible] = useState(false);
  const [fourthVisible, setFourthVisible] = useState(false);

  useEffect(() => {
    const textObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          const text = entry.target;
          if (entry.isIntersecting) {
            if (text.id === "sec1") setFirstVisible(true);
            if (text.id === "sec2") setSecondVisible(true);
            if (text.id === "sec3") setThirdVisible(true);
            if (text.id === "sec4") setFourthVisible(true);
            observer.unobserve(text);
          }
        });
      },
      { threshold: 0.3 },
    );
    const textElements = document.querySelectorAll("section");
    textElements.forEach((el) => textObserver.observe(el));
    return () => {
      textElements.forEach((el) => textObserver.unobserve(el));
    };
  }, []);

  useEffect(() => {
    const currentVideoRef = videoRef.current;
    const videoObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (!entry.isIntersecting || entry.intersectionRatio < 0.6) {
            video.pause();
          } else {
            video.play().catch((e) => console.error(e)); // ОБЯЗАТЕЛЬНО ОБРАБОТКУ catch делаем
          }
        });
      },
      { threshold: 0.6 },
    );
    videoObserver.observe(currentVideoRef);
    return () => {
      videoObserver.unobserve(currentVideoRef);
    };
  }, []);

  return (
    <>
      <section
        id="sec1"
        style={{
          minHeight: 80,
          opacity: firstVisible ? 1 : 0,
          transform: firstVisible ? "translateY(0)" : "translateY(60px)",
        }}
      ></section>
      <section
        id="sec2"
        style={{
          minHeight: 80,
          opacity: secondVisible ? 1 : 0,
          transform: secondVisible ? "translateY(0)" : "translateY(60px)",
        }}
      ></section>
      <section
        id="sec3"
        style={{
          minHeight: 80,
          opacity: thirdVisible ? 1 : 0,
          transform: thirdVisible ? "translateY(0)" : "translateY(60px)",
        }}
      ></section>
      <video
        ref={videoRef}
        src="https://blabla.com"
        muted // ОЧЕНЬ ВАЖНО
      ></video>
      <section
        id="sec4"
        style={{
          minHeight: 80,
          opacity: fourthVisible ? 1 : 0,
          transform: fourthVisible ? "translateY(0)" : "translateY(60px)",
        }}
      ></section>
    </>
  );
};
export default App;
