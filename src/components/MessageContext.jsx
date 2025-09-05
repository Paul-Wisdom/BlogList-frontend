import { createContext, useContext, useReducer } from "react";

const messageReducer = (state, action) => {
    switch(action.type){
        case 'SUCCESS':
            state = {msg: action.payload.msg, msgType: 'success'}
            return state;
        case 'ERROR':
            state = {msg: action.payload.msg, msgType: 'error'}
            return state;
        case 'CLEAR':
            state = {msg: ''}
            return state
        default:
            return state
    }
}

const MessageContext = createContext()
const MessageContextProvider = (props) => {
    const [message, messageDispatch] = useReducer(messageReducer, {msg: ''})

    return (
        <MessageContext.Provider value={[message, messageDispatch]}>
            {props.children}
        </MessageContext.Provider>
    )
}

const useMessage = () => {
    const context = useContext(MessageContext)

    return context[0]
}

const useMessageDispatch = () => {
    const context = useContext(MessageContext)

    return context[1]
}
//state = {msgType, msg}

export {MessageContextProvider, useMessage, useMessageDispatch}