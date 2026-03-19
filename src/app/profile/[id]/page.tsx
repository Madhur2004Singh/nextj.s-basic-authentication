export default async function UserProfile({ // reading params is an asynchronous task.
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    const { id } = await params;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-3xl font-bold text-white">Profile</h1>
            <hr className="my-4 w-1/2" />

            <p className="text-4xl text-white">
                Profile Page
                <span className="p-2 ml-2 rounded bg-orange-500 text-black">
                    {id}
                </span>
            </p>
        </div>
    );
}