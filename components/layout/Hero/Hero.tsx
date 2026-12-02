import styles from './Hero.module.css';

export default function Hero() {
  const links = [
    { name: 'Ver Proyectos', href: '#projects', styles: 'bg-secondary text-background' },
    { name: 'Descargar CV', href: 'CV_DonatoMarino.pdf', download: true, styles: 'border-2 border-secondary text-secondary' },
    { name: 'Contactame', href: 'mailto:donato.m07@gmail.com', styles: 'border-2 border-foreground/30 text-foreground' }
  ];

  return (
    <section id="home" className={`${styles.hero} bg-background text-foreground py-8 md:py-32`}>
      <div className={`${styles.content} max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12 lg:gap-24 items-center`}>

        {/* LEFT - Text */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-secondary to-secondary/70 bg-clip-text text-transparent leading-tight">
            Hola, soy Donato Marino
          </h1>

          <p className="text-lg md:text-xl text-secondary mb-4 md:mb-6 font-medium">
            Full Stack Developer | Java | PHP | React
          </p>

          <p className="text-sm md:text-base text-foreground/80 leading-relaxed mb-8 md:mb-10 max-w-lg">
            Desarrollador Full Stack enfocado en crear aplicaciones web modernas, eficientes y mantenibles. Con experiencia trabajando tanto en frontend como en backend, aplicando buenas prácticas y código limpio.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 flex-wrap">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                download={link.download}
                className={`${link.styles} px-6 md:px-8 py-2.5 md:py-3 rounded-lg text-sm md:text-base font-semibold hover:bg-secondary/90 transition-all duration-300 hover:scale-105 w-full sm:w-auto`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT - Code Window */}
        <div className="flex-1 w-full lg:w-auto">
          <div className={`${styles.window} w-full lg:w-auto`}>
            <div className={styles.bar}>
              <span className={`${styles.dot} ${styles.red}`}></span>
              <span className={`${styles.dot} ${styles.yellow}`}></span>
              <span className={`${styles.dot} ${styles.green}`}></span>
            </div>
            <pre className={styles.code}>
              <code>
                <span className={styles.keyword}>const</span>
                {' '}
                <span className={styles.variable}>developer</span>
                {' = {'}
                {'\n'}
                <span className={styles.property}>  name</span>
                : <span className={styles.string}>'Donato Marino'</span>,{'\n'}
                <span className={styles.property}>  skills</span>
                : [<span className={styles.string}>'Next.js'</span>, <span className={styles.string}>'Spring Boot'</span>, <span className={styles.string}>'Laravel'</span>],{'\n'}
                <span className={styles.property}>  role</span>
                : <span className={styles.string}>'Full Stack Developer'</span>,{'\n'}
                <span className={styles.property}>  status</span>
                : <span className={styles.string}>'Available for work'</span>{'\n'}
                {'}'}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}