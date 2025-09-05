import { useMessage } from "./MessageContext"

const Message = () => {
  const baseStyle = {
    width: '100vw',
    height: '36px',
    color: 'green',
    backgroundColor: 'grey',
    border: '2px solid green',
    borderRadius: '10px',
    paddingLeft: '10px',
    paddingTop: '10px'
  }

  const message = useMessage()

  const errorStyle = { ...baseStyle, color: 'red', border: '2px solid red' }
  const style = message.msgType === 'error' ? errorStyle : baseStyle
  return (message.msg ?
    <div style={style}>
      {message.msg}
    </div>
    : ''
  )
}

export default Message