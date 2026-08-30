import './AboutSection.css';

function AboutSection() {
  return (
    <section id='about' className='about-section'>
      <div className='about-wrapper container'>
        <div className='about-image'>
          <img src='/public/image.jpeg' alt='Barath Nithin KT' />
        </div>
        <div className='about-copy'>
          <h1>About Me</h1>
          <p>Hi! I'm 😎 barath nithin KT ,an ❤️‍🔥 smart boy and 👨‍💻 intermediate developer from ✨MSRUAS✨ </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
