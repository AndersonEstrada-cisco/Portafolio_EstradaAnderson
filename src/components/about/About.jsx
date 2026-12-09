import './About.css';
import girl from '../../assets/girl.svg';


const About = () => {
    return (
        <section id="about" className="about">
            <div className="about__content">
                <h2 className="about__title">About me</h2>
                <p className="about__paragraph">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum illo necessitatibus dolor eveniet dicta aliquam, distinctio optio ut consequatur inventore eius accusantium hic at quasi molestias minima, illum cupiditate nesciunt?
                </p>
                <p className="about__paragraph">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis alias laboriosam, quae ratione recusandae esse, enim, aperiam distinctio delectus assumenda dolorum doloremque velit unde deleniti dolor illo explicabo provident ad.
                </p>
                <a href="#" className="btn btn__light">dfgdfgdfg</a>
            </div>

            <figure className="about__figure">
                <img src={girl} className="about__picture" alt="chica-code" />
            </figure>
        </section>

    )
}
export default About