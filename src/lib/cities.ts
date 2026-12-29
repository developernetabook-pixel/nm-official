export type Locale = "en" | "hi";

/** Cities shown once a state is chosen. Names are the value stored on the form. */
const ALIAS: Record<string, string> = {
  Ahilyanagar: 'Ahmednagar',
  Belagavi: 'Belgaum',
  Bengaluru: 'Bangalore',
  'Chhatrapati Sambhajinagar': 'Aurangabad',
  Dharashiv: 'Osmanabad',
  Hubballi: 'Hubli',
  Kalaburagi: 'Gulbarga',
  Kochi: 'Cochin',
  Kozhikode: 'Calicut',
  Mangaluru: 'Mangalore',
  Mysuru: 'Mysore',
  Narmadapuram: 'Hoshangabad',
  Panaji: 'Panjim',
  Prayagraj: 'Allahabad',
  Puducherry: 'Pondicherry',
  Shivamogga: 'Shimoga',
  Thiruvananthapuram: 'Trivandrum',
  Udhagamandalam: 'Ooty',
  Tumakuru: 'Tumkur',
  Vadodara: 'Baroda',
  Vijayapura: 'Bijapur',
  Visakhapatnam: 'Vizag',
};

function listed(names: readonly string[]) {
  return [...new Set(names)].sort((a, b) => a.localeCompare(b, 'en'));
}

const RAW: Record<string, readonly string[]> = {
  'Andhra Pradesh': [
    'Adoni', 'Amalapuram', 'Amaravati', 'Anakapalle', 'Anantapur', 'Bapatla', 'Bhimavaram', 'Chilakaluripet', 'Chirala', 'Chittoor', 'Dharmavaram', 'Eluru', 'Gudur', 'Guntakal', 'Guntur', 'Hindupur', 'Kadapa', 'Kakinada', 'Kavali', 'Kurnool', 'Machilipatnam', 'Madanapalle', 'Mangalagiri', 'Markapur', 'Nandyal', 'Narasaraopet', 'Nellore', 'Nuzvid', 'Ongole', 'Palakollu', 'Parvathipuram', 'Proddatur', 'Rajamahendravaram', 'Srikakulam', 'Tadepalligudem', 'Tadipatri', 'Tenali', 'Tirupati', 'Vijayawada', 'Visakhapatnam', 'Vizianagaram',
  ],
  'Arunachal Pradesh': [
    'Aalo', 'Anini', 'Basar', 'Bomdila', 'Changlang', 'Daporijo', 'Hawai', 'Itanagar', 'Khonsa', 'Koloriang', 'Longding', 'Naharlagun', 'Namsai', 'Pasighat', 'Roing', 'Seppa', 'Tawang', 'Tezu', 'Yingkiong', 'Ziro',
  ],
  Assam: [
    'Barpeta', 'Biswanath Chariali', 'Bongaigaon', 'Dhemaji', 'Dhubri', 'Dibrugarh', 'Digboi', 'Diphu', 'Dispur', 'Goalpara', 'Golaghat', 'Guwahati', 'Haflong', 'Hailakandi', 'Hojai', 'Jorhat', 'Karimganj', 'Kokrajhar', 'Lumding', 'Majuli', 'Mangaldoi', 'Morigaon', 'Nagaon', 'Nalbari', 'North Lakhimpur', 'Pathsala', 'Rangia', 'Silchar', 'Sivasagar', 'Sonari', 'Tezpur', 'Tinsukia', 'Udalguri',
  ],
  Bihar: [
    'Araria', 'Arrah', 'Arwal', 'Aurangabad', 'Bagaha', 'Banka', 'Begusarai', 'Bettiah', 'Bhagalpur', 'Bhabua', 'Bihar Sharif', 'Bodh Gaya', 'Buxar', 'Chhapra', 'Danapur', 'Darbhanga', 'Dehri', 'Forbesganj', 'Gaya', 'Gopalganj', 'Hajipur', 'Jamalpur', 'Jamui', 'Jehanabad', 'Katihar', 'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani', 'Motihari', 'Munger', 'Muzaffarpur', 'Nawada', 'Patna', 'Purnia', 'Rajgir', 'Raxaul', 'Saharsa', 'Samastipur', 'Sasaram', 'Sheikhpura', 'Sheohar', 'Sitamarhi', 'Siwan', 'Supaul',
  ],
  Chhattisgarh: [
    'Ambikapur', 'Baikunthpur', 'Balod', 'Baloda Bazar', 'Bemetara', 'Bhatapara', 'Bhilai', 'Bijapur', 'Bilaspur', 'Dalli-Rajhara', 'Dantewada', 'Dhamtari', 'Durg', 'Gaurela', 'Jagdalpur', 'Janjgir', 'Jashpur', 'Kanker', 'Kawardha', 'Kondagaon', 'Korba', 'Mahasamund', 'Mungeli', 'Narayanpur', 'Raigarh', 'Raipur', 'Rajnandgaon', 'Sakti', 'Sukma', 'Surajpur',
  ],
  Goa: [
    'Bicholim', 'Canacona', 'Cuncolim', 'Curchorem', 'Mapusa', 'Margao', 'Panaji', 'Pernem', 'Ponda', 'Quepem', 'Sanguem', 'Sanquelim', 'Valpoi', 'Vasco da Gama',
  ],
  Gujarat: [
    'Ahmedabad', 'Amreli', 'Anand', 'Anjar', 'Ankleshwar', 'Bharuch', 'Bhavnagar', 'Bhuj', 'Botad', 'Dahod', 'Deesa', 'Dhoraji', 'Dwarka', 'Gandhidham', 'Gandhinagar', 'Godhra', 'Gondal', 'Halol', 'Himatnagar', 'Jamnagar', 'Jetpur', 'Junagadh', 'Kalol', 'Khambhat', 'Mehsana', 'Modasa', 'Morbi', 'Nadiad', 'Navsari', 'Palanpur', 'Palitana', 'Patan', 'Porbandar', 'Rajkot', 'Rajpipla', 'Surat', 'Surendranagar', 'Vadodara', 'Valsad', 'Vapi', 'Veraval', 'Visnagar',
  ],
  Haryana: [
    'Ambala', 'Bahadurgarh', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad', 'Gurugram', 'Hansi', 'Hisar', 'Jhajjar', 'Jind', 'Kaithal', 'Karnal', 'Kurukshetra', 'Narnaul', 'Nuh', 'Palwal', 'Panchkula', 'Panipat', 'Pehowa', 'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Thanesar', 'Tohana', 'Yamunanagar',
  ],
  'Himachal Pradesh': [
    'Baddi', 'Bilaspur', 'Chamba', 'Dalhousie', 'Dharamshala', 'Hamirpur', 'Kangra', 'Kasauli', 'Keylong', 'Kullu', 'Manali', 'Mandi', 'Nahan', 'Nalagarh', 'Palampur', 'Paonta Sahib', 'Parwanoo', 'Reckong Peo', 'Shimla', 'Solan', 'Sundernagar', 'Una',
  ],
  Jharkhand: [
    'Bokaro', 'Chaibasa', 'Chakradharpur', 'Chatra', 'Chirkunda', 'Deoghar', 'Dhanbad', 'Dumka', 'Garhwa', 'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamshedpur', 'Jamtara', 'Jharia', 'Jhumri Telaiya', 'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Madhupur', 'Medininagar', 'Pakur', 'Phusro', 'Ramgarh', 'Ranchi', 'Sahibganj', 'Saraikela', 'Simdega',
  ],
  Karnataka: [
    'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru', 'Bidar', 'Chamarajanagar', 'Chikkaballapur', 'Chikkamagaluru', 'Chitradurga', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri', 'Hosapete', 'Hubballi', 'Kalaburagi', 'Karwar', 'Kolar', 'Koppal', 'Madikeri', 'Mandya', 'Mangaluru', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi', 'Vijayapura', 'Yadgir',
  ],
  Kerala: [
    'Alappuzha', 'Attingal', 'Chalakudy', 'Changanassery', 'Chengannur', 'Cherthala', 'Ernakulam', 'Guruvayur', 'Idukki', 'Irinjalakuda', 'Kalpetta', 'Kannur', 'Kasaragod', 'Kattappana', 'Kayamkulam', 'Kochi', 'Kollam', 'Kottayam', 'Kozhikode', 'Kunnamkulam', 'Malappuram', 'Manjeri', 'Muvattupuzha', 'Nedumangad', 'Neyyattinkara', 'Palakkad', 'Pathanamthitta', 'Payyanur', 'Perinthalmanna', 'Punalur', 'Thalassery', 'Thiruvananthapuram', 'Thodupuzha', 'Thrissur', 'Tirur', 'Vadakara', 'Varkala',
  ],
  'Madhya Pradesh': [
    'Agar', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind', 'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior', 'Harda', 'Indore', 'Itarsi', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone', 'Maihar', 'Mandla', 'Mandsaur', 'Morena', 'Narmadapuram', 'Narsinghpur', 'Neemuch', 'Niwari', 'Panna', 'Raisen', 'Ratlam', 'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha',
  ],
  Maharashtra: [
    'Ahilyanagar', 'Akola', 'Amravati', 'Beed', 'Bhandara', 'Bhiwandi', 'Bhusawal', 'Chandrapur', 'Chhatrapati Sambhajinagar', 'Dhule', 'Dombivli', 'Gadchiroli', 'Gondia', 'Hingoli', 'Ichalkaranji', 'Jalgaon', 'Jalna', 'Kalyan', 'Kolhapur', 'Latur', 'Malegaon', 'Mumbai', 'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Navi Mumbai', 'Dharashiv', 'Palghar', 'Panvel', 'Parbhani', 'Pimpri-Chinchwad', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane', 'Ulhasnagar', 'Vasai-Virar', 'Wardha', 'Washim', 'Yavatmal',
  ],
  Manipur: [
    'Bishnupur', 'Chandel', 'Churachandpur', 'Imphal', 'Jiribam', 'Kakching', 'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl', 'Senapati', 'Tamenglong', 'Tengnoupal', 'Thoubal', 'Ukhrul',
  ],
  Meghalaya: [
    'Baghmara', 'Jowai', 'Mairang', 'Nongpoh', 'Nongstoin', 'Resubelpara', 'Shillong', 'Tura', 'Williamnagar',
  ],
  Mizoram: [
    'Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib', 'Lawngtlai', 'Lunglei', 'Mamit', 'Saitual', 'Serchhip',
  ],
  Nagaland: [
    'Chumukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng', 'Mokokchung', 'Mon', 'Niuland', 'Noklak', 'Peren', 'Phek', 'Shamator', 'Tseminyu', 'Tuensang', 'Wokha', 'Zunheboto',
  ],
  Odisha: [
    'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Baripada', 'Berhampur', 'Bhadrak', 'Bhubaneswar', 'Boudh', 'Cuttack', 'Deogarh', 'Dhenkanal', 'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Paradip', 'Phulbani', 'Puri', 'Rayagada', 'Rourkela', 'Sambalpur', 'Subarnapur', 'Sundargarh',
  ],
  Punjab: [
    'Abohar', 'Amritsar', 'Barnala', 'Batala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Ferozepur', 'Gurdaspur', 'Hoshiarpur', 'Jalandhar', 'Kapurthala', 'Khanna', 'Ludhiana', 'Malerkotla', 'Mansa', 'Moga', 'Mohali', 'Muktsar', 'Nawanshahr', 'Pathankot', 'Patiala', 'Phagwara', 'Rajpura', 'Rupnagar', 'Sangrur', 'Tarn Taran', 'Zirakpur',
  ],
  Rajasthan: [
    'Ajmer', 'Alwar', 'Balotra', 'Banswara', 'Baran', 'Barmer', 'Beawar', 'Bharatpur', 'Bhilwara', 'Bhiwadi', 'Bikaner', 'Bundi', 'Chittorgarh', 'Churu', 'Dausa', 'Dholpur', 'Dungarpur', 'Hanumangarh', 'Jaipur', 'Jaisalmer', 'Jalore', 'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Karauli', 'Kishangarh', 'Kota', 'Nagaur', 'Neemrana', 'Pali', 'Pratapgarh', 'Rajsamand', 'Sawai Madhopur', 'Sikar', 'Sirohi', 'Sri Ganganagar', 'Tonk', 'Udaipur',
  ],
  Sikkim: ['Gangtok', 'Gyalshing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng'],
  'Tamil Nadu': [
    'Ambur', 'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 'Dindigul', 'Erode', 'Hosur', 'Kanchipuram', 'Kanniyakumari', 'Karaikudi', 'Karur', 'Kodaikanal', 'Kovilpatti', 'Krishnagiri', 'Kumbakonam', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Nagercoil', 'Namakkal', 'Neyveli', 'Perambalur', 'Pollachi', 'Pudukkottai', 'Rajapalayam', 'Ramanathapuram', 'Rameswaram', 'Ranipet', 'Salem', 'Sivaganga', 'Sivakasi', 'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 'Tiruppur', 'Tiruvannamalai', 'Udhagamandalam', 'Vellore', 'Viluppuram', 'Virudhunagar',
  ],
  Telangana: [
    'Adilabad', 'Bhadrachalam', 'Hyderabad', 'Jagtial', 'Jangaon', 'Kamareddy', 'Karimnagar', 'Khammam', 'Mahabubabad', 'Mahabubnagar', 'Mancherial', 'Medak', 'Miryalaguda', 'Nalgonda', 'Nizamabad', 'Nirmal', 'Peddapalli', 'Ramagundam', 'Sangareddy', 'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal', 'Yadadri',
  ],
  Tripura: ['Agartala', 'Ambassa', 'Belonia', 'Dharmanagar', 'Kailashahar', 'Khowai', 'Santirbazar', 'Udaipur'],
  'Uttar Pradesh': [
    'Agra', 'Aligarh', 'Amethi', 'Amroha', 'Auraiya', 'Ayodhya', 'Azamgarh', 'Baghpat', 'Bahraich', 'Ballia', 'Balrampur', 'Banda', 'Barabanki', 'Bareilly', 'Basti', 'Bhadohi', 'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria', 'Etah', 'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Ghaziabad', 'Ghazipur', 'Gonda', 'Gorakhpur', 'Greater Noida', 'Hamirpur', 'Hapur', 'Hardoi', 'Hathras', 'Jaunpur', 'Jhansi', 'Kannauj', 'Kanpur', 'Kasganj', 'Khalilabad', 'Lakhimpur', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba', 'Mainpuri', 'Mathura', 'Mau', 'Meerut', 'Mirzapur', 'Moradabad', 'Muzaffarnagar', 'Noida', 'Orai', 'Padrauna', 'Pilibhit', 'Pratapgarh', 'Prayagraj', 'Rae Bareli', 'Rampur', 'Robertsganj', 'Saharanpur', 'Sambhal', 'Shahjahanpur', 'Shamli', 'Shravasti', 'Sitapur', 'Sultanpur', 'Unnao', 'Varanasi', 'Vrindavan',
  ],
  Uttarakhand: [
    'Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haldwani', 'Haridwar', 'Kashipur', 'Mussoorie', 'Nainital', 'Pauri', 'Pithoragarh', 'Rishikesh', 'Roorkee', 'Rudraprayag', 'Rudrapur', 'Tehri', 'Uttarkashi',
  ],
  'West Bengal': [
    'Alipurduar', 'Asansol', 'Baharampur', 'Balurghat', 'Bankura', 'Barasat', 'Bardhaman', 'Barrackpore', 'Basirhat', 'Bishnupur', 'Bolpur', 'Chinsurah', 'Cooch Behar', 'Darjeeling', 'Diamond Harbour', 'Durgapur', 'Haldia', 'Howrah', 'Jalpaiguri', 'Jangipur', 'Jhargram', 'Kalimpong', 'Kalyani', 'Kharagpur', 'Kolkata', 'Krishnanagar', 'Malda', 'Midnapore', 'Murshidabad', 'Purulia', 'Raiganj', 'Ranaghat', 'Siliguri', 'Suri',
  ],
  'Andaman and Nicobar Islands': [
    'Campbell Bay', 'Car Nicobar', 'Diglipur', 'Havelock', 'Hut Bay', 'Mayabunder', 'Neil Island', 'Port Blair', 'Rangat',
  ],
  Chandigarh: ['Chandigarh'],
  'Dadra and Nagar Haveli and Daman and Diu': ['Daman', 'Diu', 'Silvassa'],
  Delhi: ['Delhi', 'Dwarka', 'Janakpuri', 'Karol Bagh', 'Laxmi Nagar', 'Najafgarh', 'Narela', 'New Delhi', 'Rohini', 'Saket', 'Shahdara'],
  'Jammu and Kashmir': [
    'Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal', 'Jammu', 'Kathua', 'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch', 'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba', 'Shopian', 'Sopore', 'Srinagar', 'Udhampur',
  ],
  Ladakh: ['Drass', 'Kargil', 'Leh', 'Nubra', 'Zanskar'],
  Lakshadweep: ['Agatti', 'Amini', 'Andrott', 'Kadmat', 'Kalpeni', 'Kavaratti', 'Kiltan', 'Minicoy'],
  Puducherry: ['Karaikal', 'Mahe', 'Puducherry', 'Yanam'],
};

export const CITIES_BY_STATE: Record<string, readonly string[]> = Object.fromEntries(
  Object.entries(RAW).map(([state, names]) => [state, listed(names)]),
);

export function citiesForState(state: string): readonly string[] {
  return CITIES_BY_STATE[state] ?? [];
}

export function cityOptions(state: string, locale: Locale = 'en'): { value: string; label: string; search: string }[] {
  return citiesForState(state).map((name) => {
    const alias = ALIAS[name];
    const en = alias ? `${name} (${alias})` : name;
    return { value: name, label: en, search: en };
  });
}
