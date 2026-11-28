// providers/FirebaseAuthProvider.tsx
"use client"

import { useEffect, useMemo, useState } from "react"
import {
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithPopup,
    signOut as firebaseSignOut,
} from "firebase/auth"
import { auth } from "@/lib/firebase/client"
import { AuthContext, type AuthContextValue, type AuthUser } from "@/contexts/AuthContext"

export default function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [loading, setLoading] = useState(auth !== null)

    useEffect(() => {
        if (!auth) return
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser ? { uid: firebaseUser.uid, email: firebaseUser.email } : null)
            setLoading(false)
        })
        return unsubscribe
    }, [])

    const value = useMemo<AuthContextValue>(
        () => ({
            isConfigured: auth !== null,
            user,
            loading,
            getIdToken: async () => (auth?.currentUser ? auth.currentUser.getIdToken() : null),
            signInWithGoogle: async () => {
                if (!auth) throw new Error("Firebase の接続設定が必要です")
                await signInWithPopup(auth, new GoogleAuthProvider())
            },
            signOut: async () => {
                if (auth) await firebaseSignOut(auth)
            },
        }),
        [user, loading],
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
