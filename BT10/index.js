function groupAnagrams(words) {
    const map = new Map();

    for (let word of words) {
        // Sắp xếp chữ cái trong từ để làm "khóa"
        let key = word.split('').sort().join('');
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key).push(word);
    }

    return Array.from(map.values());
}

// Test
const input = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(groupAnagrams(input));
// Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]]
