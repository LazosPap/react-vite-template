import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (

    <div className="py-10">
      <h1 className="py-4 text-4xl font-semibold text-black dark:text-white">
        <span className="mt-1 text-4xl leading-none font-bold md:text-[4rem]">
          Home Page
        </span>
      </h1>
    </div>
  );
}
