import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabaseClient/supabase-client'

const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, session) => {
                if (event === "SIGNED_OUT") {
                    setSession(null)
                } else if (session) {
                    setSession(session)
                }
                setLoading(false)
            }
        )

        return () => subscription.unsubscribe()
    }, [])

    return (
        <AuthContext.Provider value={{ session, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    return useContext(AuthContext);
}