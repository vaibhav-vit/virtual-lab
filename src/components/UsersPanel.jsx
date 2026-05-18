export default function UsersPanel({ users, userCount }) {
  return (
    <div className="absolute top-32 right-6 z-10 pointer-events-none">
      <div
        className="rounded-xl p-3 w-44"
        style={{
          background: "rgba(13,13,26,0.9)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <p className="text-gray-500 font-mono text-[9px] uppercase tracking-widest mb-2">
          Online Users
        </p>
        {users.length === 0 ? (
          <p className="text-gray-600 font-mono text-[9px]">No users yet</p>
        ) : (
          <div className="flex flex-col gap-1.5">
            {users.map((u, i) => (
              <div key={u.id} className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: u.color }}
                />
                <span className="text-gray-400 font-mono text-[9px] truncate">
                  {i === 0 ? "You" : `User ${i + 1}`}
                </span>
                <span
                  className="ml-auto font-mono text-[8px]"
                  style={{ color: u.color }}
                >
                  ●
                </span>
              </div>
            ))}
          </div>
        )}
        <div className="mt-2 pt-2 border-t border-white/5">
          <p className="text-gray-600 font-mono text-[9px]">
            Total: <span className="text-white">{userCount}</span>
          </p>
        </div>
      </div>
    </div>
  );
}