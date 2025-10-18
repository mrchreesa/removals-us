import MainBtn from "@/components/shared/button/main-btn";

interface Hero2SlideProps {
	slide: {
		title: string;
		description: string;
		background: string;
		icon: string;
		infoTitle: string;
		infoDesc: string;
	};
	slideIndex: number;
}

const Hero2Slide = ({ slide, slideIndex }: Hero2SlideProps) => {
	return (
		<div className={`single-slide-item slide-${slideIndex}`} style={{ backgroundImage: `url(${slide.background})` }}>
			<div className="overlay"></div>
			<div className="container">
				<div className="row align-items-center">
					<div className="col-12 col-lg-8  ">
						<div className="hero-area-content">
							<div className="section-title">
								<h1>{slide.title}</h1>
								<p>{slide.description}</p>
							</div>
							<MainBtn href="/services" text="Our Services" className="primary" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Hero2Slide;
