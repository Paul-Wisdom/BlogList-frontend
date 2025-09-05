import { createContext, useContext, useReducer } from "react";

const userReducer = (state, action) => {
    switch(action.type){
        case 'SAVE':
            state = action.payload
            return state;
        case 'CLEAR':
            state = null
            return state;
        default:
            return state
    }
}

const userContext = createContext()

const UserContextProvider = (props) => {
    const [user, userDispatch] = useReducer(userReducer, null);

    return(
        <userContext.Provider value={[user, userDispatch]}>
            {props.children}
        </userContext.Provider>
    )
}

const useUser = () => {
    const context = useContext(userContext)

    return context[0]
}

const useUserDispatch = () => {
    const context = useContext(userContext)

    return context[1]
}

export {UserContextProvider, useUser, useUserDispatch}