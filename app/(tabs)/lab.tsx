import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
	Button,
	FlatList,
	StyleSheet,
	Text,
	TextInput,
	View,
} from "react-native";

const hospitalData = [
	{ date: "01/23", name: "NRL" },
	{ date: "07/16", name: "Teaching Hospital" },
	{ date: "11/28", name: "SRL" },
];

export default function HospitalDetailsScreen() {
	const router = useRouter();
	const [search, setSearch] = useState("");

	const filteredHospitals = hospitalData.filter((h) =>
		h.name.toLowerCase().includes(search.toLowerCase())
	);

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Hospital Details</Text>
			<TextInput
				placeholder="Search Hospital"
				value={search}
				onChangeText={setSearch}
				style={styles.search}
			/>
			<FlatList
				data={filteredHospitals}
				keyExtractor={(item) => item.name}
				renderItem={({ item }) => (
					<View style={styles.hospitalItem}>
						<Text>{item.date}</Text>
						<Text style={styles.hospitalName}>{item.name}</Text>
					</View>
				)}
			/>
			<Button
				title="View Reports"
				onPress={() => router.push("/hospital")} // matches report.tsx
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { padding: 20, flex: 1, backgroundColor: "#fff" },
	title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
	search: { borderWidth: 1, padding: 10, borderRadius: 5, marginBottom: 20 },
	hospitalItem: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginBottom: 10,
	},
	hospitalName: { fontWeight: "bold" },
	viewButton: {
		marginTop: 20,
		backgroundColor: "#999",
		padding: 12,
		alignItems: "center",
		borderRadius: 5,
	},
	viewButtonText: { color: "#fff", fontWeight: "bold" },
});
