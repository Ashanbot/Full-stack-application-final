
"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLogin } from "@/hooks/useAuth"
import { toast } from "sonner"
import { loginSchema, type LoginFormData } from "@/lib/authValidation"

// Reusable Form Input Component
interface FormInputProps {
  id: string
  label: string
  type?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
}

function FormInput({ id, label, type = "text", value, onChange, required = false }: FormInputProps) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  )
}

// Form Structure Component
interface FormStructureProps {
  title: string
  onSubmit: (e: React.FormEvent) => void
  children: React.ReactNode
  submitText: string
  isLoading: boolean
  footerText: string
  footerLinkText: string
  footerLinkTo: string
}

function FormStructure({ 
  title, 
  onSubmit, 
  children, 
  submitText, 
  isLoading, 
  footerText, 
  footerLinkText, 
  footerLinkTo 
}: FormStructureProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            {children}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? `${submitText}...` : submitText}
            </Button>
          </form>
          <p className="text-center mt-4 text-sm">
            {footerText}{" "}
            <Link to={footerLinkTo} className="text-blue-600 hover:underline">
              {footerLinkText}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export function Login() {
  const navigate = useNavigate()
  const loginMutation = useLogin()
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: ""
  })
  const [errors, setErrors] = useState<Partial<LoginFormData>>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const validatedData = loginSchema.parse(formData)
      setErrors({})
      
      loginMutation.mutate(validatedData, {
        onSuccess: (response) => {
          toast.success(response.message)
          navigate('/')
        },
        onError: (error: any) => {
          toast.error(error.message || 'Login failed')
        }
      })
    } catch (error: any) {
      if (error.errors) {
        const fieldErrors: Partial<LoginFormData> = {}
        error.errors.forEach((err: any) => {
          fieldErrors[err.path[0] as keyof LoginFormData] = err.message
        })
        setErrors(fieldErrors)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const formFields = [
    {
      id: "email",
      label: "Email",
      type: "email",
      required: true
    },
    {
      id: "password",
      label: "Password",
      type: "password",
      required: true
    }
  ]

  return (
    <FormStructure
      title="Login"
      onSubmit={handleSubmit}
      submitText="Login"
      isLoading={loginMutation.isPending}
      footerText="Don't have an account?"
      footerLinkText="Register"
      footerLinkTo="/register"
    >
      {formFields.map((field) => (
        <FormInput
          key={field.id}
          id={field.id}
          label={field.label}
          type={field.type}
          value={formData[field.id as keyof typeof formData]}
          onChange={handleChange}
          required={field.required}
        />
      ))}
    </FormStructure>
  )
}