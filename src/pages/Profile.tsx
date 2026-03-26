import {useState, useEffect, type SyntheticEvent} from 'react'
import {supabase} from "./lib/supabase.ts";
import type {User} from "@supabase/supabase-js";

export const Profile = (props: {user: User | null}) => {
    const { user } = props
    const [loading, setLoading] = useState(true)
    const [username, setUsername] = useState<string | null>(null)
    const [subscriptionUrl, setSubscriptionUrl] = useState<string | null>(null)

    useEffect(() => {
        let ignore = false
        async function getProfile() {
            setLoading(true)

            const { data, error } = await supabase
                .from('users')
                .select(`username, subscriptionUrl`)
                .eq('uuid', user?.id)
                .single()
          console.log(data)
            if (!ignore) {
                if (error) {
                    console.warn(error)
                } else if (data) {
                    setUsername(data.username)
                    setSubscriptionUrl(data.subscriptionUrl)
                }
            }

            setLoading(false)
        }

        getProfile().then((res) => console.log('res', res))

        return () => {
            ignore = true
        }
    }, [user])

    async function updateProfile(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault()

        setLoading(true)

        const updates = {
            username
        }

        const data = await supabase.from('users').upsert(updates)
      console.log(data)
        setLoading(false)
    }

    return (
        <form onSubmit={updateProfile} className="form-widget">
            <div>
                <label htmlFor="email">Email</label>
                <input id="email" type="text" value={user?.email} disabled />
            </div>
            <div>
                <label htmlFor="username">Name</label>
                <input
                    id="username"
                    type="text"
                    required
                    value={username || ''}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="subscriptionUrl">subscriptionUrl</label>
                <input
                    id="subscriptionUrl"
                    type="text"
                    value={subscriptionUrl || ''}
                    onChange={(e) => setSubscriptionUrl(e.target.value)}
                />
            </div>

            <div>
                <button className="button block primary" type="submit" disabled={loading}>
                    {loading ? 'Loading ...' : 'Update'}
                </button>
            </div>

            <div>
                <button className="button block" type="button" onClick={() => supabase.auth.signOut()}>
                    Sign Out
                </button>
            </div>
        </form>
    )
}