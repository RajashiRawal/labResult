import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs>
			<Tabs.Screen name="hospital" options={{ title: "Hospital" }} />
			<Tabs.Screen name="report" options={{ title: "Report" }} />
			<Tabs.Screen name="lab" options={{ title: "Lab" }} />
		</Tabs>
	);
}
