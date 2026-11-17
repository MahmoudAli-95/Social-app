import PostForm from "../../components/Posts/components/PostForm";
import Postlisting from "../../components/Posts/Postlisting";

export default function HomePage() {
  return (
    <>
      <main className="mt-5">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 gap-8">
            <div className=" col-span-12 post-listing space-y-8">
              <PostForm />
              <Postlisting />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
