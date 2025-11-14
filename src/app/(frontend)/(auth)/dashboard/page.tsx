import { getUser } from '../actions/getUser'
import type { Customer, TierProps } from '@/payload-types'
import { ResetPasswordButton } from '../components/ResetPasswordButton'
import { Customers } from '@/collections/Customers/config'
import UpdateForm from '../components/UpdateForm'

export default async function Page() {
  const user = (await getUser()) as Customer

  const tiers = Customers.fields
    .filter((field) => field.type === 'radio')
    .filter((field) => field.name === 'tier')[0].options

  return (
    // <main
    //   className={`grid grid-cols-1 md:grid-cols-2 gap-8 my-8 px-4 mx-auto w-full md:max-w-[1200px]`}
    // >
    <main className={` gap-8 my-8 px-4 mx-auto w-full md:max-w-[600px]`}>
      <div className={`flex flex-col w-full my-8 gap-4`}>
        <div>
          {user.avatarUrl && (
            <div
              className="mt-4 flex flex-col items-center
           gap-2 mb-4"
            >
              <img
                src={`/gtalytics/avatars/${user.avatarUrl}`}
                alt="User Avatar"
                className="w-24 h-24 rounded-full object-cover"
              />
              <h1 className="font-bold">{user.username ? user.username : user.email}</h1>
            </div>
          )}
          <h1 className="font-bold">Account Details</h1>
          <p>Change your account details below.</p>
        </div>
        <UpdateForm user={user} tiers={tiers as TierProps[]} />
        <div>
          <ResetPasswordButton email={user.email as string} />
        </div>
      </div>
    </main>
  )
}
