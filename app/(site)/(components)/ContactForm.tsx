export default async function ContactForm() {
  return (
    <form
      action=''
      className='grid grid-cols-1 gap-4'
    >
      <div className='flex flex-col gap-4 text-center'>
        <h2 className='text-4xl font-semibold'>
          Let's connect and make amazing projects!
        </h2>
        <p>
          Have a product to ship, a system to untangle, or a team that needs
          another pair of hands? My inbox is open. Available for freelance and
          full-time remote roles.
        </p>
      </div>
      <div className='flex flex-col gap-4 justify-center align-middle items-stretch'>
        <label htmlFor=''>Name</label>
        <input
          className='border bg-transparent text-white p-2 rounded-xl shadow-sm'
          type='text'
        />
        <label htmlFor=''>Email</label>
        <input
          className='border bg-transparent text-white p-2 rounded-xl shadow-sm'
          type='text'
        />
        <label htmlFor=''>Message</label>
        <textarea
          name=''
          id=''
          className='border bg-transparent text-white p-2 rounded-xl shadow-sm'
        ></textarea>
        <button
          className='flex items-center align-middle justify-center gap-x-2 bg-clip-border backdrop-blur border hover:border-amber-400 dark:hover:border-emerald-400  duration-200 mt-4 py-2 text-center font-medium rounded-[2em] hover:bg-amber-400 hover:text-gray-900 dark:hover:bg-emerald-400 text-md'
          type='submit'
        >
          Send
        </button>
      </div>
    </form>
  );
}





