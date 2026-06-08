import SignIn from "../pages/Auth/SignIn"
import Signup from "../pages/Auth/Signup"

const AuthRoutes =[
    { path: 'signin', element: <SignIn/> },
    { path: 'signup', element: <Signup /> },
]

export default AuthRoutes