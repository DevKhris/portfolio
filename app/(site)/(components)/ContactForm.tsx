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
      <div className="flex flex-col gap-4 justify-center align-middle items-stretch">
        <label htmlFor=''>Name</label>
        <input type='text' />
        <label htmlFor=''>Email</label>
        <input type='text' />
        <label htmlFor=''>Message</label>
        <textarea
          name=''
          id=''
        ></textarea>
        <button type='submit'>Send</button>
      </div>
    </form>
  );
}


