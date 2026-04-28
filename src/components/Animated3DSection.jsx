const Animated3DSection = () => {
  const img1 = '/3d-images/dragon_1.jpg';
  const img2 = '/3d-images/dragon_2.jpg';
  const img3 = '/3d-images/dragon_3.jpg';
  const img4 = '/3d-images/dragon_4.jpg';
  const img5 = '/3d-images/dragon_5.jpg';
  const img6 = '/3d-images/dragon_6.jpg';
  const img7 = '/3d-images/dragon_7.jpg';
  const img8 = '/3d-images/dragon_8.jpg';
  const img9 = '/3d-images/dragon_9.jpg';
  const img10 = '/3d-images/dragon_10.jpg';
  const modelImg = '/3d-images/model.png';

  return (
    <section id="our-work" className="banner" style={{
      backgroundColor: '#d2d2d2',
      backgroundImage: `repeating-linear-gradient(
        to right,
        transparent 0 100px,
        #25283b22 100px 101px
      ),
      repeating-linear-gradient(
        to bottom,
        transparent 0 100px,
        #25283b22 100px 101px
      )`,
      position: 'relative',
      minHeight: '100vh'
    }}>
      <div className="slider" style={{ '--quantity': '10' }}>
        <div className="item" style={{ '--position': '1' }}><img src={img1} alt="Campaign Work" /></div>
        <div className="item" style={{ '--position': '2' }}><img src={img2} alt="SEO Results" /></div>
        <div className="item" style={{ '--position': '3' }}><img src={img3} alt="Social Media" /></div>
        <div className="item" style={{ '--position': '4' }}><img src={img4} alt="Paid Ads" /></div>
        <div className="item" style={{ '--position': '5' }}><img src={img5} alt="Content Creation" /></div>
        <div className="item" style={{ '--position': '6' }}><img src={img6} alt="Analytics" /></div>
        <div className="item" style={{ '--position': '7' }}><img src={img7} alt="Brand Strategy" /></div>
        <div className="item" style={{ '--position': '8' }}><img src={img8} alt="Client Results" /></div>
        <div className="item" style={{ '--position': '9' }}><img src={img9} alt="Growth Marketing" /></div>
        <div className="item" style={{ '--position': '10' }}><img src={img10} alt="Digital Campaigns" /></div>
      </div>

      <div className="content">
        <h1 data-content="OUR WORK">OUR WORK</h1>
        <div className="author">
          <h2>DIGIBIRDS360</h2>
          <p><b>Our Portfolio</b></p>
          <p>Real campaigns. Real results. See how we've helped 200+ brands grow and scale.</p>
        </div>
        <div className="model" style={{ backgroundImage: `url(${modelImg})` }}></div>
      </div>
    </section>
  );
};

export default Animated3DSection;