'use client';
import {useState} from "react";

export default function RegisterScreen() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")

    const inputs = [
        {
            label: "Name",
            placeholder: "Enter your name",
            value: name,
            onChange: setName
        },
        {
            label: "Email",
            placeholder: "Enter your email",
            value: email,
            onChange: setEmail
        },
        {
            label: "Phone",
            placeholder: "Enter your phone number",
            value: phone,
            onChange: setPhone
        }
    ]
    return (
        <>
            <div className="flex flex-col justify-center items-center">
                {
                    inputs.map((input, i) => (
                        <InputField
                            key={i}
                            label={input.label}
                            placeholder={input.placeholder}
                            value={input.value}
                            onChange={input.onChange}
                        />
                    ))
                }
            </div>
            <div>
                {
                    name.trim().length === 0 ?
                        <ErrorMessage message="Name cannot be empty"></ErrorMessage> : <p></p>
                }
                {
                    !(/(01[0-9]{9})/).test(phone.trim()) ?
                        <ErrorMessage message="Invalid phone number"></ErrorMessage> : <p></p>
                }
                {
                    !(/([a-zA-z.\-_0-9])\@/).test(email.trim()) ?
                        <ErrorMessage message="Invalid email address"></ErrorMessage> : <p></p>
                }
            </div>
        </>
    )
}

export function InputField(
    {label, placeholder, value, onChange}:
    { label: string, placeholder: string, value: string, onChange: (value: string) => void }) {
    return (
        <div className="fliex flex-col justify-center my-1">
            <label>{label + ':\t'}</label>
            <input className="mx-auto max-w-lg rounded-2xl shadow-lg focus:ring-2 focus:ring-blue-500 p-2" type="text"
                   placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)}/>
        </div>
    )
}

export function ErrorMessage({message}: { message: string }) {
    return (
        <p className="border-red-500 text-red-600 bg-green-50 text-green-800 text-center">{message}</p>
    );
}