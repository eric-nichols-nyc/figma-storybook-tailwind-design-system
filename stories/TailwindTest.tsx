export const TailwindTest = () => {
  return (
    <div className="p-8 bg-blue-500 text-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-4">Tailwind CSS Test</h1>
      <p className="text-lg">
        If you can see blue background, white text, padding, rounded corners, and a shadow, 
        then Tailwind CSS is working correctly in Storybook!
      </p>
      <button className="mt-4 px-6 py-2 bg-white text-blue-500 rounded hover:bg-gray-100 transition-colors">
        Test Button
      </button>
    </div>
  );
};

