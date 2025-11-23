export function PlanHeading({heading,title}) {
  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-4xl md:text-6xl font-bold leading-14">
        {heading}
      </h1>

      <p className="text-lg text-gray-500">
        {title}
      </p>
    </div>
  );
}
