import { Link } from 'react-router-dom'
import { WELCOME_PHOTO } from '../data/rooms'
import Reveal from './Reveal'

export default function Welcome() {
  return (
    <section className="section welcome" id="welcome">
      <Reveal className="img-wrap">
        <img src={WELCOME_PHOTO} alt="Golden Petal Resort in the Kumaon hills" loading="lazy" />
        <small>Jolikote · Uttarakhand</small>
      </Reveal>
      <div>
        <Reveal><span className="eyebrow">About Golden Petal</span></Reveal>
        <Reveal delay={0.1}>
          <h2>An Experience Beyond the Ordinary</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="lead">
            Set amidst the serene landscapes of Jolikote, Uttarakhand, Golden Petal
            is a destination shaped by the beauty of its surroundings and a
            commitment to thoughtful hospitality.
          </p>
          <p className="lead">
            Inspired by the tranquillity of the Kumaon hills, Golden Petal offers
            an inviting blend of contemporary comfort, understated elegance, and
            the timeless charm of mountain living.
          </p>
          <p className="lead">
            Every element of the resort is designed to create a sense of ease and
            belonging — from our thoughtfully appointed accommodations and scenic
            private balconies to our culinary experiences celebrating diverse
            flavours and regional traditions.
          </p>
          <p className="lead">
            Whether it is a leisurely escape, a family retreat, or a moment of
            quiet indulgence, Golden Petal offers a setting where guests can slow
            down, reconnect, and experience the destination at their own pace.
          </p>
          <p className="lead">
            Our philosophy is simple: to deliver hospitality that feels effortless,
            experiences that feel meaningful, and stays that leave a lasting
            impression.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="about-signoff">Golden Petal — A Distinctive Mountain Retreat.</p>
        </Reveal>
        <Reveal delay={0.3}><div className="rule" /></Reveal>
        <Reveal delay={0.3}>
          <Link to="/rooms" className="btn">Explore Rooms &amp; Suites</Link>
        </Reveal>
      </div>
    </section>
  )
}
