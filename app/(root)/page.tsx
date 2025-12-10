import Hello from "@/components/hello";

const page = () => {
  console.log("what component is this");
  return (
    <main>
        
        <div className="text-5xl underline">Welcome to Next JS</div>
        <Hello />
     </main>
  )
}

export default page
