import { createContext, ReactNode, useContext, useMemo, useReducer } from "react";

export const APP_IDS = ["about", "experience", "projects", "skills", "resume", "terminal", "contact", "browser"] as const;
export type AppId = (typeof APP_IDS)[number];

export const APPS: Record<AppId, { title: string; w: number; h: number }> = {
	about: { title: "About Me", w: 720, h: 470 },
	experience: { title: "Experience", w: 860, h: 560 },
	projects: { title: "Projects", w: 960, h: 580 },
	skills: { title: "Skills", w: 780, h: 580 },
	resume: { title: "Resume", w: 780, h: 700 },
	terminal: { title: "Terminal", w: 680, h: 430 },
	contact: { title: "Contact", w: 640, h: 500 },
	browser: { title: "Browser", w: 1040, h: 660 },
};

export interface WindowState {
	id: AppId;
	z: number;
	minimized: boolean;
	/** What to show inside the app, e.g. a project name or a demo URL. */
	target?: string;
	/** Bumped on every targeted open, so re-opening the same target still registers. */
	rev: number;
}

type Action =
	| { type: "open"; id: AppId; target?: string }
	| { type: "close" | "focus" | "minimize"; id: AppId }
	| { type: "closeAll" };

const topZ = (wins: WindowState[]) => Math.max(0, ...wins.map((w) => w.z));

function reducer(wins: WindowState[], a: Action): WindowState[] {
	switch (a.type) {
		case "open": {
			const z = topZ(wins) + 1;
			return wins.some((w) => w.id === a.id)
				? wins.map((w) => (w.id === a.id ? { ...w, z, minimized: false, target: a.target ?? w.target, rev: w.rev + (a.target ? 1 : 0) } : w))
				: [...wins, { id: a.id, z, minimized: false, target: a.target, rev: 0 }];
		}
		case "focus": {
			const top = topZ(wins);
			return wins.map((w) => (w.id === a.id && w.z !== top ? { ...w, z: top + 1 } : w));
		}
		case "minimize":
			return wins.map((w) => (w.id === a.id ? { ...w, minimized: true } : w));
		case "close":
			return wins.filter((w) => w.id !== a.id);
		case "closeAll":
			return [];
	}
}

interface Actions {
	open: (id: AppId, target?: string) => void;
	close: (id: AppId) => void;
	focus: (id: AppId) => void;
	minimize: (id: AppId) => void;
	closeAll: () => void;
}

// Actions live in their own context so app content never re-renders when
// another window is focused or closed.
const ActionsContext = createContext<Actions>(null!);
const StateContext = createContext<WindowState[]>([]);

export function WindowsProvider({ initial, children }: { initial: AppId[]; children: ReactNode }) {
	const [wins, dispatch] = useReducer(reducer, initial, (ids) => ids.map((id, i) => ({ id, z: i + 1, minimized: false, rev: 0 })));
	const actions = useMemo<Actions>(
		() => ({
			open: (id, target) => dispatch({ type: "open", id, target }),
			close: (id) => dispatch({ type: "close", id }),
			focus: (id) => dispatch({ type: "focus", id }),
			minimize: (id) => dispatch({ type: "minimize", id }),
			closeAll: () => dispatch({ type: "closeAll" }),
		}),
		[],
	);
	return (
		<ActionsContext.Provider value={actions}>
			<StateContext.Provider value={wins}>{children}</StateContext.Provider>
		</ActionsContext.Provider>
	);
}

export const useWindowActions = () => useContext(ActionsContext);
export const useWindows = () => useContext(StateContext);

export function useActiveApp(): AppId | undefined {
	const visible = useWindows().filter((w) => !w.minimized);
	return visible.sort((a, b) => b.z - a.z)[0]?.id;
}
