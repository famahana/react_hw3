import { useState, type ChangeEvent, type FormEvent, useEffect } from "react"
import "./registration.css"


type User = FormData & {
    id:number
}

type FormData = {
    email:string
    secondName:string
    firstName:string
    phoneNumber:string
    password:string
    repeatPassword:string

}
type Errors = {
    email?:string
    secondName?:string
    firstName?:string
    phoneNumber?:string
    password?:string
    repeatPassword?:string
}

const RegistrationForm = () =>{
    const [users,setUsers] = useState<User[]>([])
    useEffect(()=>{
            console.log("Пользователи:",users)
        },[users])
    const generateId = () => Date.now()
    const [formData, setFormData] = useState<FormData>({
        email: "",
        secondName: "",
        firstName: "",
        phoneNumber: "",
        password: "",
        repeatPassword: ""
    })
    const [errors,setErrors] = useState<Errors>({})
    const handleChange = (e:ChangeEvent<HTMLInputElement>) =>{
        const {name, value} = e.target
        setFormData((prev) => ({
            ...prev,
            [name]:value,
        }))
        setErrors((prev) => ({
            ...prev,
            [name]:undefined,
        }))
    }
    const validate = ():boolean =>{
        const newErrors: Errors = {}
        if(!formData.email){
            newErrors.email = "Email обовʼязковий"
        } else if (!/\S+@\S+\.\S+/.test(formData.email)){
            newErrors.email = "Некоректний email"
        }
        if (!formData.secondName){
            newErrors.secondName = "Прізвище обовʼязкове"
        }
        if(!formData.firstName){
            newErrors.firstName = "Імʼя обовʼязкове"
        }
        if(!formData.phoneNumber){
            newErrors.phoneNumber = "Телефон обовʼязковий"

        } else if (!/^(\+380|380)\d{9}$/.test(formData.phoneNumber)){
            newErrors.phoneNumber = "Формат: +380XXXXXXXXX"
        }
        if (!formData.password){
            newErrors.password = "Пароль обовʼязковий"

        }else if (formData.password.length < 6){
            newErrors.password = "Мінімум 6 символів"
        }
        if (formData.repeatPassword !== formData.password){
            newErrors.repeatPassword = "Паролі не співпадають"
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length ===0

    }
    const handleSubmit = (e:FormEvent)=>{
        e.preventDefault()
        if(!validate()) return
        const newUser: User = {
            id:generateId(),
            ...formData,
        }
        setUsers((prev) => [...prev,newUser])
        
        setFormData({
            email:"",
            secondName:"",
            firstName:"",
            phoneNumber:"",
            password:"",
            repeatPassword:"",
        })
        alert("Реєстрація успішна")
    }
    return(
        <form onSubmit={handleSubmit}>
            <h2 className="form-title">Реєстрація</h2>
            <div className="form-group">
                <input 
                type="email" 
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                />
                {errors.email && <p className="error">{errors.email}</p>}
            </div>
            <div className="form-group">
                <input 
                type="text"
                name="secondName"
                placeholder="Призвище"
                value={formData.secondName}
                onChange={handleChange} 
                />
                {errors.secondName && <p className="error">{errors.secondName}</p>}

            </div>
             <div className="form-group">
                <input 
                type="text"
                name="firstName"
                placeholder="Імʼя"
                value={formData.firstName}
                onChange={handleChange} 
                />
                {errors.firstName && <p className="error">{errors.firstName}</p>}

            </div>
            <div className="form-group">
                <input 
                type="tel"
                name="phoneNumber"
                placeholder="+380XXXXXXXXX"
                value={formData.phoneNumber}
                onChange={handleChange} 
                />
                {errors.phoneNumber && <p className="error">{errors.phoneNumber}</p>}

            </div>
            <div className="form-group">
                <input 
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange} 
                />
                {errors.password && <p className="error">{errors.password}</p>}

            </div>
             <div className="form-group">
                <input 
                type="password"
                name="repeatPassword"
                placeholder="Password"
                value={formData.repeatPassword}
                onChange={handleChange} 
                />
                {errors.repeatPassword && <p className="error">{errors.repeatPassword}</p>}

            </div>
            
            
            
            <button type="submit">Зареєструватися</button>
        </form>
    )
}

export default RegistrationForm