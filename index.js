const Button = props => {
  const {className, btnTitle} = props
  return (
    <div>
      <button className={className}>{btnTitle}</button>
    </div>
  )
}

const element = (
  <div className='main-container'>
    <h1 className='heading'>Social Buttons</h1>
    <div className="btn-container">
      <Button className='like-button' btnTitle='Like' />
      <Button className='comment-button' btnTitle='Comment' />
      <Button className='share-button' btnTitle='Share' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
