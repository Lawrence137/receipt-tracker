export default function Upload() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Upload a receipt</h1>
      <div className="mt-6 flex h-64 max-w-xl flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white text-center">
        <p className="font-medium">Drop a receipt photo here</p>
        <p className="mt-1 text-sm text-slate-500">or tap to take a picture (coming in week 3)</p>
      </div>
    </div>
  );
}