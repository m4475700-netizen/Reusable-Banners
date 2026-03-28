// Write your code here.
import './index.css'

const BannerCardItem = props => {
  const {cardDetails} = props
  const {headerText, description, className} = cardDetails
  return (
    <li className={`${className} card`}>
      <h1 className="BannerHead"> {headerText}</h1>
      <p className="BannerDescription">{description}</p>
      <button className="btnStyle" type="button">
        Show More{' '}
      </button>
    </li>
  )
}

export default BannerCardItem
