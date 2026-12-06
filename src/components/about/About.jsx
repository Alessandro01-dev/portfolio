import { Row, Col, Button } from 'react-bootstrap'
import classes from './About.module.css'
import { useLanguage } from '../../contexts/LanguageContext'

const About = () => {
  const { content, language } = useLanguage()

  const cvFileName = `Alessandro_Aronica_CV_${language.toUpperCase()}.pdf`

  return (
    <section id="about" className="py-5 h-100">
      <Row className="flex-column h-100">
        <Col className="m-0 text-center text-md-start h-100">
          <div className="d-flex flex-column gap-3 text-center text-md-start h-100">
            <div>
              <h2 className="fw-bold mb-4">{content.about.title}</h2>
              <p className={`${classes['intro-text']} lead m-0`}>
                {content.about.intro}
              </p>
            </div>
            <p className="text-secondary">{content.about.text1}</p>
            <p className="text-secondary">{content.about.text2}</p>
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
              <Button
                variant="outline-light"
                href={`${import.meta.env.BASE_URL}/${cvFileName}`}
                download={cvFileName}
                size="sm"
              >
                {content.about.downloadCvBtn}
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </section>
  )
}

export default About
