import NextAuth from 'next-auth'
import type { NextAuthOptions } from 'next-auth'
import GitHubProvider, { GithubProfile } from 'next-auth/providers/github'

export const options: NextAuthOptions = {
    providers: [
        GitHubProvider({
            clientId: process.env.GITHUB_ID as string,
            clientSecret: process.env.GITHUB_SECRET as string,
            profile(profile: GithubProfile) {
                return {
                  id: profile.id.toString(),
                  name: profile.name,
                  userName: profile.login,
                  email: profile.email,
                  image: profile.avatar_url,
                };
            }
        })
    ],
}

export default NextAuth(options);