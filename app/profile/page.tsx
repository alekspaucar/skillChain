import { ProfileHeader } from "@/components/profile-header"
import { ProfileSkills } from "@/components/profile-skills"
import { ProfileRecognition } from "@/components/profile-recognition"

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <ProfileHeader />
      <ProfileSkills />
      <ProfileRecognition />
    </div>
  )
}
