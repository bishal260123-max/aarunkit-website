import React, { useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { signInWithGoogle, auth, db } from '../lib/firebase';
import { collection, addDoc, doc, setDoc, getDoc, getDocs, deleteDoc, updateDoc, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import { X, Plus, Save, Trash2, LogOut, Package, Image as ImageIcon, LayoutGrid, ChevronRight, MessageSquare, Edit, Wrench, FileText, Download } from 'lucide-react';

interface AdminDashboardProps {
  onClose: () => void;
}

interface Category {
  id: string;
  title: string;
  description: string;
}

export default function AdminDashboard({ onClose }: AdminDashboardProps) {
  const { user, isAdmin, adminRole } = useAuth();
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [projectCategories, setProjectCategories] = React.useState<{id: string, name: string}[]>([]);
  const [brochureCategories, setBrochureCategories] = React.useState<{id: string, name: string}[]>([]);
  const [items, setItems] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const isInitialLoad = React.useRef(true);

  const [newProject, setNewProject] = useState({
    title: '',
    category: '',
    imageUrl: '',
    location: '',
    description: ''
  });

  const [newProjectCategory, setNewProjectCategory] = useState({
    name: ''
  });

  const [newCategory, setNewCategory] = useState({
    title: '',
    description: ''
  });

  const [newProduct, setNewProduct] = useState({
    name: '',
    categoryId: '',
    imageUrl: '',
    description: '',
    brand: '',
    capacity: '',
    type: ''
  });

  const [newBrochure, setNewBrochure] = useState({
    title: '',
    category: '',
    description: '',
    fileUrl: '',
    thumbnailUrl: ''
  });

  const [newBrochureCategory, setNewBrochureCategory] = useState({
    name: ''
  });

  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<'admin' | 'editor'>('editor');

  const [siteSettings, setSiteSettings] = useState({
    phone1: '+91 75859 87084',
    phone2: '+91 891-8857610',
    email: 'aarunkitenterprise@gmail.com',
    address: 'ISKCON Mandir Road, Salugara, Siliguri, WB 734001',
    facebookUrl: '#',
    instagramUrl: '#',
    googleUrl: '#',
    stat1_label: 'Projects Completed', stat1_value: '100+',
    stat2_label: 'ISO Standards', stat2_value: '100%',
    stat3_label: 'Service Legacy', stat3_value: '5+',
    stat4_label: 'Specialty Chemicals', stat4_value: '25+'
  });

  const [activeTab, setActiveTab] = useState<'projects' | 'project-categories' | 'products' | 'categories' | 'inquiries' | 'settings' | 'brochures' | 'brochure-categories' | 'admins'>('projects');
  const [status, setStatus] = useState({ message: '', type: '' as 'success' | 'error' | '' });
  const [isUploading, setIsUploading] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmSeed, setConfirmSeed] = useState(false);

  const setStatusMessage = (message: string, type: 'success' | 'error' | '' = 'success', duration = 5000) => {
    setStatus({ message, type });
    if (duration > 0) {
      setTimeout(() => setStatus({ message: '', type: '' }), duration);
    }
  };

  const handleRawFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      // Document total size must be < 1MB. Base64 adds ~33% overhead.
      // 950KB is the absolute limit for the raw file before encoding.
      if (file.size > 950000) { 
        setStatusMessage("PDF is too large for database storage. Please host on Hostinger and paste the link instead.", "error", 7000);
        return;
      }
      
      setIsUploading(true);
      const reader = new FileReader();
      reader.onload = (event) => {
        setter(event.target?.result as string);
        setIsUploading(false);
        setStatusMessage("PDF attached successfully.", "success");
      };
      reader.onerror = () => {
        setIsUploading(false);
        setStatusMessage("Failed to read file.", "error");
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setStatusMessage("Processing asset...", "success", 0);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        // Final optimization strategy:
        // 1. If file is > 5MB, we aggressively resize
        // 2. We always enforce MAX_DIMENSION to fit Firestore's 1MB document limit
        const MAX_DIMENSION = file.size > 5000000 ? 1000 : 1600;
        
        if (width > height && width > MAX_DIMENSION) {
          height *= MAX_DIMENSION / width;
          width = MAX_DIMENSION;
        } else if (height > MAX_DIMENSION) {
          width *= MAX_DIMENSION / height;
          height = MAX_DIMENSION;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          // Compress quality based on file size to balance clarity vs storage
          const quality = file.size > 5000000 ? 0.6 : 0.8;
          const compressedUrl = canvas.toDataURL('image/jpeg', quality);
          
          setter(compressedUrl);
          setIsUploading(false);
          setStatusMessage("Visual asset optimized and attached.", "success");
        } else {
          setter(event.target?.result as string); // Fallback
          setIsUploading(false);
          setStatusMessage("Asset attached (no compression).", "success");
        }
      };
      img.onerror = () => {
        setIsUploading(false);
        setStatusMessage("Failed to process image.", "error");
      };
      img.src = event.target?.result as string;
    };
    reader.onerror = () => {
      setIsUploading(false);
      setStatusMessage("Failed to read file.", "error");
    };
    reader.readAsDataURL(file);
    
    // Reset input so the same file can be selected again
    e.target.value = '';
  };

  const seedDefaultData = async () => {
    if (!confirmSeed) {
      setConfirmSeed(true);
      setTimeout(() => setConfirmSeed(false), 3000);
      return;
    }
    setConfirmSeed(false);
    setStatus('Seeding defaults...');
    try {
      // Seed Settings
      await setDoc(doc(db, 'settings', 'global'), {
        phone1: '+91 75859 87084',
        phone2: '+91 891-8857610',
        email: 'aarunkitenterprise@gmail.com',
        address: 'ISKCON Mandir Road, Salugara, Siliguri, WB 734001',
        facebookUrl: 'https://facebook.com',
        instagramUrl: 'https://instagram.com',
        googleUrl: 'https://google.com',
        stat1_label: 'Projects Completed', stat1_value: '100+',
        stat2_label: 'ISO Standards', stat2_value: '100%',
        stat3_label: 'Service Legacy', stat3_value: '5+',
        stat4_label: 'Specialty Chemicals', stat4_value: '25+'
      });

      const defaultCategories = [
        { title: "Waterproofing Products", description: "High-performance chemical systems for structural protection." },
        { title: "Water Treatment Systems", description: "Industrial and residential purification hardware." },
        { title: "Swimming Pool Equipment & Supplies", description: "Hardware and chemicals for pool maintenance." },
        { title: "Fabrication Work", description: "Custom structural and storage solutions." }
      ];

      for (const cat of defaultCategories) {
        const catRef = await addDoc(collection(db, 'productCategories'), cat);
        let prods: any[] = [];
        
        if (cat.title.includes('Waterproofing')) {
          prods = [
            { name: "Crystalline Waterproofing", brand: "Vura", description: "Integral waterproofing for concrete structures.", imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800" },
            { name: "Bituminous Membranes", brand: "Dr. Fixit / Pidilite", description: "Torch-on and cold-applied sheets for foundations.", imageUrl: "https://images.unsplash.com/photo-1621905252507-b0885f81e3a4?auto=format&fit=crop&q=80&w=800" },
            { name: "PU Liquid Membranes", brand: "Asian Paints / Vura", description: "Highly elastic coatings for exposed roofs.", imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800" },
            { name: "Epoxy Coatings", brand: "Technical Hub", description: "Chemical resistant floor and wall systems.", imageUrl: "https://images.unsplash.com/photo-1581094288338-2314dddb7ee4?auto=format&fit=crop&q=80&w=800" },
            { name: "Injection Grouting", brand: "Polymer Base", description: "Filling cracks and voids in masonry/concrete.", imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800" }
          ];
        } else if (cat.title.includes('Treatment')) {
          prods = [
            { name: "Packaged RO Plants", capacity: "500 LPH - 10,000 LPH", description: "Complete reverse osmosis systems for commercial use.", imageUrl: "https://images.unsplash.com/photo-1585822314051-5d9f0f9b6c0b?auto=format&fit=crop&q=80&w=800" },
            { name: "Domestic / Commercial RO", capacity: "10 LPH - 250 LPH", description: "Water purification systems for small scale setups.", imageUrl: "https://images.unsplash.com/photo-1585822314051-5d9f0f9b6c0b?auto=format&fit=crop&q=80&w=800" },
            { name: "DM Plants", type: "Two Bed & Mix Bed", description: "De-mineralized water plants for laboratory/industrial use.", imageUrl: "https://images.unsplash.com/photo-1581093126277-8f6ec3247c21?auto=format&fit=crop&q=80&w=800" },
            { name: "Iron & Arsenic Removal", capacity: "Customizable", description: "Specialized media for deep-bore water treatment.", imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800" },
            { name: "Package Sewage (PSTP)", type: "Modern Design", description: "Decentralized sewage treatment for complexes.", imageUrl: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800" },
            { name: "Effluent Treatment Plant (ETP)", type: "Industrial Scale", description: "Advanced systems to treat commercial wastewater.", imageUrl: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800" },
            { name: "Water Softeners", capacity: "High Volume", description: "Ion-exchange systems to prevent scale buildup.", imageUrl: "https://images.unsplash.com/photo-1544006659-f0b21884dc1d?auto=format&fit=crop&q=80&w=800" }
          ];
        } else if (cat.title.includes('Fabrication')) {
          prods = [
            { name: "Stainless Steel (SS) Tanks", capacity: "Custom Sizes", description: "Food grade and industrial SS storage tanks.", imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800" },
            { name: "Mild Steel (MS) Tanks", capacity: "High Volume", description: "Durable and coated MS storage for varying scales.", imageUrl: "https://images.unsplash.com/photo-1581093126277-8f6ec3247c21?auto=format&fit=crop&q=80&w=800" },
            { name: "Custom Structural Mounts", type: "Heavy Duty", description: "Robust platforms and skids for plant machinery.", imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800" }
          ];
        } else {
          prods = [
            { name: "High-Rate Sand Filters", brand: "Industrial Grade", description: "For crystal clear filtration in large pools.", imageUrl: "https://images.unsplash.com/photo-1563911302283-d2bc129e0570?auto=format&fit=crop&q=80&w=800" },
            { name: "Dosing & Circulation Pumps", brand: "Energy Efficient", description: "Automated chemical dosing and flow controllers.", imageUrl: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=800" },
            { name: "Cleaning Robots & Kits", brand: "Maintenance Focus", description: "Complete toolkit for site management and debris removal.", imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800" },
            { name: "Pool Chemicals", brand: "TCCA / Algaecide", description: "High-purity chlorine and pH balancers for safety.", imageUrl: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=800" },
            { name: "Pool Decorative Lights", brand: "LED Systems", description: "Submerged lighting systems for architectural aesthetics.", imageUrl: "https://images.unsplash.com/photo-1534067783941-51c9c23ecfd3?auto=format&fit=crop&q=80&w=800" }
          ];
        }

        for (const prod of prods) {
          await addDoc(collection(db, 'products'), { ...prod, categoryId: catRef.id });
        }
      }

      // Seed Gallery Projects
      const defaultProjects = [
        { title: "Commercial RO Installation", category: "Water Treatment", imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1000", location: "Industrial Estate, Siliguri", description: "Design and deployment of a 10,000 LPH RO plant for a food processing unit.", createdAt: new Date().toISOString() },
        { title: "Industrial ETP Setup", category: "Water Treatment", imageUrl: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=1000", location: "Textile Hub, Surat", description: "Advanced Effluent Treatment Plant for manufacturing wastewater recycling.", createdAt: new Date().toISOString() },
        { title: "Stainless Steel Storage Terminal", category: "Fabrication", imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=1000", location: "Pharma Zone, Siliguri", description: "Custom 50KL food-grade SS tanks for chemical storage.", createdAt: new Date().toISOString() },
        { title: "Basement Waterproofing", category: "Waterproofing", imageUrl: "https://images.unsplash.com/photo-1621905252507-b0885f81e3a4?auto=format&fit=crop&q=80&w=1000", location: "Luxury Apartments, Gangtok", description: "Multi-layered crystalline and bituminous treatment for high-pressure underground water table.", createdAt: new Date().toISOString() },
        { title: "High-Volume MS Reservoirs", category: "Fabrication", imageUrl: "https://images.unsplash.com/photo-1581093126277-8f6ec3247c21?auto=format&fit=crop&q=80&w=1000", location: "Refinery Complex, Haldia", description: "Heavy-duty Mild Steel tanks with anti-corrosive epoxy coating.", createdAt: new Date().toISOString() }
      ];

      for (const project of defaultProjects) {
        await addDoc(collection(db, 'projects'), project);
      }

      const defaultBrochureCategories = [
        { name: "Waterproofing" },
        { name: "Water Treatment" },
        { name: "Technical Datasheet" },
        { name: "Certifications" },
        { name: "Others" }
      ];

      for (const cat of defaultBrochureCategories) {
        await addDoc(collection(db, 'brochureCategories'), cat);
      }

      const defaultProjectCategories = [
        { name: "Waterproofing" },
        { name: "Water Treatment" },
        { name: "Industrial Flooring" },
        { name: "Fabrication" },
        { name: "Others" }
      ];

      for (const cat of defaultProjectCategories) {
        await addDoc(collection(db, 'projectCategories'), cat);
      }

      // Seed main admin
      await setDoc(doc(db, 'adminEmails', 'bishal260123@gmail.com'), {
        email: 'bishal260123@gmail.com',
        role: 'admin',
        addedAt: new Date().toISOString()
      });

      setStatus('Inventory initialized!');
      fetchCategories();
      fetchBrochureCategories();
      fetchProjectCategories();
      fetchItems();
    } catch (err) {
      console.error(err);
      setStatus('Seeding failed.');
    }
  };

  React.useEffect(() => {
    if (isAdmin) {
      fetchCategories();
      fetchBrochureCategories();
      fetchProjectCategories();
      fetchItems();
      fetchSettings();
    }
  }, [isAdmin, activeTab]);

  React.useEffect(() => {
    if (!isAdmin) return;

    // Request notification permission
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        setNotificationPermission(permission);
      });
    }

    // Real-time listener for inquiries
    isInitialLoad.current = true;
    const inquiriesRef = collection(db, 'contactInquiries');
    const q = query(inquiriesRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      // If we are on the inquiries tab, update the items list in real-time
      if (activeTab === 'inquiries') {
        setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      }

      // Check for new inquiries to show notification
      snapshot.docChanges().forEach((change) => {
        if (change.type === "added" && !isInitialLoad.current) {
          const data = change.doc.data();
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification(`New Inquiry: ${data.fullName}`, {
              body: `${data.functionalNeed} - ${data.projectIntent.substring(0, 50)}...`,
              icon: '/vite.svg'
            });
          }
        }
      });

      isInitialLoad.current = false;
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'contactInquiries');
    });

    return () => unsubscribe();
  }, [isAdmin, activeTab]);

  const fetchSettings = async () => {
    try {
      const docSnap = await getDoc(doc(db, 'settings', 'global'));
      if (docSnap.exists()) {
        setSiteSettings(prevSettings => ({
          ...prevSettings,
          ...docSnap.data()
        }) as any);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Updating parameters...');
    try {
      await setDoc(doc(db, 'settings', 'global'), siteSettings);
      setStatus('Global configuration updated.');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'settings');
    }
  };

  const fetchProjectCategories = async () => {
    try {
      const q = query(collection(db, 'projectCategories'), orderBy('name'));
      const snapshot = await getDocs(q);
      setProjectCategories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any)));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const q = query(collection(db, 'productCategories'), orderBy('title'));
      const snapshot = await getDocs(q);
      setCategories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category)));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBrochureCategories = async () => {
    try {
      const q = query(collection(db, 'brochureCategories'), orderBy('name'));
      const snapshot = await getDocs(q);
      setBrochureCategories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any)));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchItems = async () => {
    if (activeTab === 'settings' || activeTab === 'inquiries') {
      if (activeTab === 'settings') setItems([]);
      return;
    }
    setLoading(true);
    try {
      const collectionName = activeTab === 'projects' ? 'projects' : 
                          activeTab === 'products' ? 'products' : 
                          activeTab === 'categories' ? 'productCategories' : 
                          activeTab === 'project-categories' ? 'projectCategories' :
                          activeTab === 'brochures' ? 'brochures' :
                          activeTab === 'brochure-categories' ? 'brochureCategories' :
                          activeTab === 'admins' ? 'adminEmails' :
                          'contactInquiries';
      const snapshot = await getDocs(collection(db, collectionName));
      setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!newProject.imageUrl) {
      alert('Portfolio asset requires an image (Upload or URL).');
      return;
    }
    setStatusMessage(editingItemId ? 'Updating Project...' : 'Saving Project...', 'success', 0);
    try {
      if (editingItemId) {
        await updateDoc(doc(db, 'projects', editingItemId), { ...newProject });
        setStatusMessage('Project successfully updated.');
      } else {
        await addDoc(collection(db, 'projects'), { ...newProject, createdAt: new Date().toISOString() });
        setStatusMessage('Project successfully added to gallery.');
      }
      setNewProject({ title: '', category: 'Waterproofing', imageUrl: '', location: '', description: '' });
      setEditingItemId(null);
      fetchItems();
    } catch (error) {
      handleFirestoreError(error, editingItemId ? OperationType.UPDATE : OperationType.CREATE, 'projects');
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(editingItemId ? 'Updating Category...' : 'Creating Category...', 'success', 0);
    try {
      if (editingItemId) {
        await updateDoc(doc(db, 'productCategories', editingItemId), { ...newCategory });
        setStatusMessage('Category successfully updated.');
      } else {
        await addDoc(collection(db, 'productCategories'), newCategory);
        setStatusMessage('Category mapping established.');
      }
      setNewCategory({ title: '', description: '' });
      setEditingItemId(null);
      fetchCategories();
      fetchItems();
    } catch (error) {
      handleFirestoreError(error, editingItemId ? OperationType.UPDATE : OperationType.CREATE, 'productCategories');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.imageUrl) {
      alert('Inventory item requires a product visual (Upload or URL).');
      return;
    }
    setStatusMessage(editingItemId ? 'Updating Product...' : 'Indexing Product...', 'success', 0);
    try {
      if (editingItemId) {
        await updateDoc(doc(db, 'products', editingItemId), { ...newProduct });
        setStatusMessage('Product successfully updated.');
      } else {
        await addDoc(collection(db, 'products'), { ...newProduct, createdAt: new Date().toISOString() });
        setStatusMessage('Product live in inventory.');
      }
      setNewProduct({ name: '', categoryId: '', imageUrl: '', description: '', brand: '', capacity: '', type: '' });
      setEditingItemId(null);
      fetchItems();
    } catch (error) {
      handleFirestoreError(error, editingItemId ? OperationType.UPDATE : OperationType.CREATE, 'products');
    }
  };

  const handleAddBrochure = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrochure.fileUrl) {
      alert('Brochure requires a file (PDF URL or Upload).');
      return;
    }
    setStatusMessage(editingItemId ? 'Updating Brochure...' : 'Publishing Brochure...', 'success', 0);
    try {
      if (editingItemId) {
        await updateDoc(doc(db, 'brochures', editingItemId), { ...newBrochure });
        setStatusMessage('Brochure successfully updated.');
      } else {
        await addDoc(collection(db, 'brochures'), { ...newBrochure, createdAt: new Date().toISOString() });
        setStatusMessage('Brochure is now available for download.');
      }
      setNewBrochure({ title: '', category: 'Corporate', description: '', fileUrl: '', thumbnailUrl: '' });
      setEditingItemId(null);
      fetchItems();
    } catch (error) {
      handleFirestoreError(error, editingItemId ? OperationType.UPDATE : OperationType.CREATE, 'brochures');
    }
  };

  const handleAddProjectCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(editingItemId ? 'Updating Category...' : 'Creating Category...', 'success', 0);
    try {
      if (editingItemId) {
        await updateDoc(doc(db, 'projectCategories', editingItemId), { ...newProjectCategory });
        setStatusMessage('Category successfully updated.');
      } else {
        await addDoc(collection(db, 'projectCategories'), newProjectCategory);
        setStatusMessage('Gallery category added.');
      }
      setNewProjectCategory({ name: '' });
      setEditingItemId(null);
      fetchProjectCategories();
      fetchItems();
    } catch (error) {
      handleFirestoreError(error, editingItemId ? OperationType.UPDATE : OperationType.CREATE, 'projectCategories');
    }
  };

  const handleAddBrochureCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(editingItemId ? 'Updating Category...' : 'Creating Category...', 'success', 0);
    try {
      if (editingItemId) {
        await updateDoc(doc(db, 'brochureCategories', editingItemId), { ...newBrochureCategory });
        setStatusMessage('Category successfully updated.');
      } else {
        await addDoc(collection(db, 'brochureCategories'), newBrochureCategory);
        setStatusMessage('Brochure category added.');
      }
      setNewBrochureCategory({ name: '' });
      setEditingItemId(null);
      fetchBrochureCategories();
      fetchItems();
    } catch (error) {
      handleFirestoreError(error, editingItemId ? OperationType.UPDATE : OperationType.CREATE, 'brochureCategories');
    }
  };

  const handleAddAdminEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newAdminEmail.trim().toLowerCase();
    if (!email) return;
    setStatusMessage(editingItemId ? 'Updating administrative access...' : 'Granting administrative access...', 'success', 0);
    try {
      if (editingItemId) {
        await updateDoc(doc(db, 'adminEmails', editingItemId), { role: newAdminRole });
        setStatusMessage('Admin role updated.');
      } else {
        await setDoc(doc(db, 'adminEmails', email), { 
          email, 
          role: newAdminRole, 
          addedAt: new Date().toISOString() 
        });
        setStatusMessage('Admin access granted.');
      }
      setNewAdminEmail('');
      setNewAdminRole('editor');
      setEditingItemId(null);
      fetchItems();
    } catch (error) {
      handleFirestoreError(error, editingItemId ? OperationType.UPDATE : OperationType.CREATE, 'adminEmails');
    }
  };

  const handleResendNotification = async (item: any) => {
    setStatusMessage('Resending notification...', 'success', 0);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: item.fullName,
          email: item.email || '',
          phone: item.phone || '',
          need: item.functionalNeed,
          message: item.projectIntent
        })
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        await updateDoc(doc(db, 'contactInquiries', item.id), {
          notificationStatus: 'sent',
          notificationSentTo: result.sentTo,
          notificationMessageId: result.messageId,
          notificationError: null
        });
        setStatusMessage(`Notification sent successfully to ${result.sentTo}`);
      } else {
        const errMsg = result.details || result.error || 'Email notification failed';
        await updateDoc(doc(db, 'contactInquiries', item.id), {
          notificationStatus: 'failed',
          notificationError: errMsg
        });
        setStatusMessage(`Notification failed: ${errMsg}`, 'error');
      }
    } catch (error: any) {
      console.error('Resend error:', error);
      setStatusMessage(`Network or server error: ${error.message}`, 'error');
    }
  };

  const handleCancelEdit = () => {
    setEditingItemId(null);
    if (activeTab === 'projects') {
      setNewProject({ title: '', category: 'Waterproofing', imageUrl: '', location: '', description: '' });
    } else if (activeTab === 'categories') {
      setNewCategory({ title: '', description: '' });
    } else if (activeTab === 'products') {
      setNewProduct({ name: '', categoryId: '', imageUrl: '', description: '', brand: '', capacity: '', type: '' });
    } else if (activeTab === 'brochures') {
      setNewBrochure({ title: '', category: brochureCategories[0]?.name || '', description: '', fileUrl: '', thumbnailUrl: '' });
    } else if (activeTab === 'brochure-categories') {
      setNewBrochureCategory({ name: '' });
    } else if (activeTab === 'project-categories') {
      setNewProjectCategory({ name: '' });
    } else if (activeTab === 'admins') {
      setNewAdminEmail('');
      setNewAdminRole('editor');
    }
  };

  const handleTabChange = (tab: 'projects' | 'project-categories' | 'products' | 'categories' | 'inquiries' | 'settings' | 'brochures' | 'brochure-categories' | 'admins') => {
    setActiveTab(tab);
    setEditingItemId(null);
    setConfirmDeleteId(null);
    setNewProject({ title: '', category: projectCategories[0]?.name || '', imageUrl: '', location: '', description: '' });
    setNewCategory({ title: '', description: '' });
    setNewProduct({ name: '', categoryId: '', imageUrl: '', description: '', brand: '', capacity: '', type: '' });
    setNewBrochure({ title: '', category: brochureCategories[0]?.name || '', description: '', fileUrl: '', thumbnailUrl: '' });
    setNewBrochureCategory({ name: '' });
    setNewProjectCategory({ name: '' });
    setNewAdminEmail('');
    setNewAdminRole('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditItem = (item: any) => {
    setEditingItemId(item.id);
    if (activeTab === 'projects') {
      setNewProject({
        title: item.title || '',
        category: item.category || projectCategories[0]?.name || '',
        imageUrl: item.imageUrl || '',
        location: item.location || '',
        description: item.description || ''
      });
    } else if (activeTab === 'categories') {
      setNewCategory({
        title: item.title || '',
        description: item.description || ''
      });
    } else if (activeTab === 'products') {
      setNewProduct({
        name: item.name || '',
        categoryId: item.categoryId || '',
        imageUrl: item.imageUrl || '',
        description: item.description || '',
        brand: item.brand || '',
        capacity: item.capacity || '',
        type: item.type || ''
      });
    } else if (activeTab === 'brochures') {
      setNewBrochure({
        title: item.title || '',
        category: item.category || brochureCategories[0]?.name || '',
        description: item.description || '',
        fileUrl: item.fileUrl || '',
        thumbnailUrl: item.thumbnailUrl || ''
      });
    } else if (activeTab === 'brochure-categories') {
      setNewBrochureCategory({
        name: item.name || ''
      });
    } else if (activeTab === 'project-categories') {
      setNewProjectCategory({
        name: item.name || ''
      });
    } else if (activeTab === 'admins') {
      setNewAdminEmail(item.email || '');
      setNewAdminRole(item.role || 'editor');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      setTimeout(() => setConfirmDeleteId(null), 3000);
      return;
    }
    setConfirmDeleteId(null);
    
    if (activeTab === 'admins' && id === 'bishal260123@gmail.com') {
      setStatus('Cannot remove primary administrator.');
      setTimeout(() => setStatus(''), 3000);
      return;
    }

    const collectionName = activeTab === 'projects' ? 'projects' : 
                          activeTab === 'products' ? 'products' : 
                          activeTab === 'categories' ? 'productCategories' : 
                          activeTab === 'project-categories' ? 'projectCategories' :
                          activeTab === 'brochures' ? 'brochures' :
                          activeTab === 'brochure-categories' ? 'brochureCategories' :
                          activeTab === 'admins' ? 'adminEmails' :
                          'contactInquiries';
    
    setStatusMessage(`Removing item from ${collectionName}...`, 'success', 0);
    try {
      await deleteDoc(doc(db, collectionName, id));
      setStatusMessage('Successfully removed.');
      await fetchItems();
      if (activeTab === 'categories') await fetchCategories();
    } catch (error) {
      console.error('Delete error:', error);
      setStatusMessage('Delete failed. Please check permissions.', 'error');
      handleFirestoreError(error, OperationType.DELETE, collectionName);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-primary p-6">
        <div className="bg-white p-8 rounded-sm shadow-2xl max-w-md w-full text-center">
          <h2 className="text-2xl font-bold mb-6">Admin Access</h2>
          <button 
            onClick={signInWithGoogle}
            className="w-full bg-brand-accent text-white py-4 font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-primary p-6">
        <div className="bg-white p-8 rounded-sm shadow-2xl max-w-md w-full text-center">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p className="text-brand-muted mb-6">Your account ({user.email}) does not have administrative privileges.</p>
          <button 
            onClick={() => auth.signOut()}
            className="text-sm font-bold text-brand-accent uppercase tracking-widest"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] bg-brand-bg overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-primary">Management Console</h2>
            <p className="text-[10px] sm:text-sm text-brand-muted mt-1 uppercase tracking-widest truncate">Logged in as {user.email}</p>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button 
              onClick={seedDefaultData}
              className={`flex-1 sm:flex-none text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] px-3 sm:px-4 py-2 hover:bg-white transition-all border ${confirmSeed ? 'bg-red-500 text-white border-red-500' : 'bg-brand-accent text-brand-primary border-brand-accent'}`}
            >
              {confirmSeed ? 'Click to Confirm Seed' : 'Seed Defaults'}
            </button>
            <button 
              onClick={() => auth.signOut()}
              className="p-2 text-brand-muted hover:text-brand-accent transition-colors"
              title="Sign Out"
            >
              <LogOut size={20} />
            </button>
            <button 
              onClick={onClose}
              className="p-2 bg-brand-primary text-white hover:bg-brand-accent transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto no-scrollbar gap-2 sm:gap-4 mb-4 sm:mb-8 border-b border-brand-border sticky top-0 bg-brand-bg z-10 pt-2 pb-0">
          <button 
            onClick={() => handleTabChange('projects')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'projects' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <ImageIcon size={14} /> Gallery
          </button>
          <button 
            onClick={() => handleTabChange('project-categories')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'project-categories' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <LayoutGrid size={14} /> Gallery Cats
          </button>
          <button 
            onClick={() => handleTabChange('categories')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'categories' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <LayoutGrid size={14} /> Categories
          </button>
          <button 
            onClick={() => handleTabChange('products')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'products' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <Package size={14} /> Inventory
          </button>
          <button 
            onClick={() => handleTabChange('inquiries')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'inquiries' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <MessageSquare size={14} /> Inquiries
          </button>
          <button 
            onClick={() => handleTabChange('brochures')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'brochures' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <FileText size={14} /> Brochures
          </button>
          <button 
            onClick={() => handleTabChange('brochure-categories')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'brochure-categories' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <LayoutGrid size={14} /> Brochure Cats
          </button>
          {adminRole === 'admin' && (
            <button 
              onClick={() => handleTabChange('admins')}
              className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'admins' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
            >
              <LogOut size={14} className="rotate-180" /> Admins
            </button>
          )}
          <button 
            onClick={() => handleTabChange('settings')}
            className={`flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 text-[9px] sm:text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${activeTab === 'settings' ? 'border-brand-accent text-brand-primary' : 'border-transparent text-brand-muted'}`}
          >
            <Plus size={14} /> Settings
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Form Side */}
          <div className="lg:col-span-2 space-y-12">
            <div className="bg-white border border-brand-border p-8 rounded-sm">
              {activeTab === 'projects' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    {editingItemId ? <Edit size={20} className="text-brand-accent" /> : <Plus size={20} className="text-brand-accent" />}
                    {editingItemId ? 'Update Gallery Project' : 'New Gallery Submission'}
                  </h3>
                  <form onSubmit={handleAddProject} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Project Title</label>
                        <input required value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="e.g., Siliguri Mall Waterproofing" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Category tag</label>
                        <select required value={newProject.category} onChange={e => setNewProject({...newProject, category: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent bg-white">
                          <option value="">Select Category</option>
                          {projectCategories.map(cat => (
                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Site Location</label>
                        <input value={newProject.location} onChange={e => setNewProject({...newProject, location: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="City, Area..." />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Brief Summary</label>
                        <input value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="Technical highlight..." />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Image Source (Upload or URL)</label>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={e => handleImageUpload(e, (url) => setNewProject({...newProject, imageUrl: url}))}
                            className="hidden" 
                            id="project-upload"
                          />
                          <label 
                            htmlFor="project-upload"
                            className={`px-4 py-2 bg-brand-bg border border-brand-border text-[9px] font-bold uppercase tracking-widest cursor-pointer hover:border-brand-accent transition-colors flex items-center gap-2 ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            {isUploading ? (
                              <>
                                <div className="w-2 h-2 border-2 border-brand-accent border-t-transparent rounded-full animate-spin" />
                                Processing...
                              </>
                            ) : (
                              'Browse Files'
                            )}
                          </label>
                          <span className="text-[9px] text-brand-muted uppercase">Optimized for Storage</span>
                        </div>
                        <input value={newProject.imageUrl} onChange={e => setNewProject({...newProject, imageUrl: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="Or paste direct image link..." />
                        {newProject.imageUrl && (
                          <div className="flex items-center gap-4">
                            <img src={newProject.imageUrl || undefined} alt="Preview" className="w-20 h-10 object-cover border border-brand-border" />
                            <button 
                              type="button"
                              onClick={() => setNewProject({...newProject, imageUrl: ''})}
                              className="text-[9px] font-bold text-red-500 uppercase flex items-center gap-1 hover:underline underline-offset-2"
                            >
                              <X size={10} /> Remove Asset
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="bg-brand-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-all flex-1">{editingItemId ? 'Update Project' : 'Deploy to Gallery'}</button>
                      {editingItemId && <button type="button" onClick={handleCancelEdit} className="bg-white border border-brand-border text-brand-primary px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all whitespace-nowrap">Cancel Edit</button>}
                    </div>
                  </form>
                </>
              )}

              {activeTab === 'categories' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    {editingItemId ? <Edit size={20} className="text-brand-accent" /> : <Plus size={20} className="text-brand-accent" />}
                    {editingItemId ? 'Update Product Category' : 'Create Product Category'}
                  </h3>
                  <form onSubmit={handleAddCategory} className="space-y-6">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Category Title</label>
                      <input required value={newCategory.title} onChange={e => setNewCategory({...newCategory, title: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="e.g., Structural Chemicals" />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Short Description</label>
                      <input required value={newCategory.description} onChange={e => setNewCategory({...newCategory, description: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="Purpose of this group..." />
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="bg-brand-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-all flex-1">{editingItemId ? 'Update Category' : 'Initialize Category'}</button>
                      {editingItemId && <button type="button" onClick={handleCancelEdit} className="bg-white border border-brand-border text-brand-primary px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all whitespace-nowrap">Cancel</button>}
                    </div>
                  </form>
                </>
              )}

              {activeTab === 'products' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    {editingItemId ? <Edit size={20} className="text-brand-accent" /> : <Plus size={20} className="text-brand-accent" />}
                    {editingItemId ? 'Edit Inventory Item' : 'Add Product Component'}
                  </h3>
                  <form onSubmit={handleAddProduct} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Item Name</label>
                        <input required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="e.g., RO Membrane 4040" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Parent Category</label>
                        <select required value={newProduct.categoryId} onChange={e => setNewProduct({...newProduct, categoryId: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent bg-white">
                          <option value="">Select Category</option>
                          {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.title}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Brand</label>
                        <input value={newProduct.brand} onChange={e => setNewProduct({...newProduct, brand: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Capacity</label>
                        <input value={newProduct.capacity} onChange={e => setNewProduct({...newProduct, capacity: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Type</label>
                        <input value={newProduct.type} onChange={e => setNewProduct({...newProduct, type: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Product Image (Upload or URL)</label>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={e => handleImageUpload(e, (url) => setNewProduct({...newProduct, imageUrl: url}))}
                            className="hidden" 
                            id="product-upload"
                          />
                          <label 
                            htmlFor="product-upload"
                            className={`px-4 py-2 bg-brand-bg border border-brand-border text-[9px] font-bold uppercase tracking-widest cursor-pointer hover:border-brand-accent transition-colors flex items-center gap-2 ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            {isUploading ? (
                              <>
                                <div className="w-2 h-2 border-2 border-brand-accent border-t-transparent rounded-full animate-spin" />
                                Processing...
                              </>
                            ) : (
                              'Browse Files'
                            )}
                          </label>
                          <span className="text-[9px] text-brand-muted uppercase">Optimized for Storage</span>
                        </div>
                        <input value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="Or paste direct image link..." />
                        {newProduct.imageUrl && (
                          <div className="flex items-center gap-4">
                            <img src={newProduct.imageUrl || undefined} alt="Preview" className="w-20 h-10 object-cover border border-brand-border" />
                            <button 
                              type="button"
                              onClick={() => setNewProduct({...newProduct, imageUrl: ''})}
                              className="text-[9px] font-bold text-red-500 uppercase flex items-center gap-1 hover:underline underline-offset-2"
                            >
                              <X size={10} /> Remove Asset
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Technical Description</label>
                      <textarea required value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full border border-brand-border p-4 outline-none focus:border-brand-accent" rows={3} />
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="bg-brand-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-all flex-1">{editingItemId ? 'Update Product' : 'Commit to Catalog'}</button>
                      {editingItemId && <button type="button" onClick={handleCancelEdit} className="bg-white border border-brand-border text-brand-primary px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all whitespace-nowrap">Cancel</button>}
                    </div>
                  </form>
                </>
              )}
              {activeTab === 'brochures' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    {editingItemId ? <Edit size={20} className="text-brand-accent" /> : <Plus size={20} className="text-brand-accent" />}
                    {editingItemId ? 'Update Brochure' : 'New Technical Brochure'}
                  </h3>
                  <form onSubmit={handleAddBrochure} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Brochure Title</label>
                        <input required value={newBrochure.title} onChange={e => setNewBrochure({...newBrochure, title: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="e.g., Corporate Profile 2024" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Category</label>
                        <select required value={newBrochure.category} onChange={e => setNewBrochure({...newBrochure, category: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent bg-white">
                          <option value="">Select Category</option>
                          {brochureCategories.map(cat => (
                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Short Description</label>
                      <input value={newBrochure.description} onChange={e => setNewBrochure({...newBrochure, description: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="What is in this PDF..." />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Brochure File (PDF Source)</label>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <input 
                            type="file" 
                            accept=".pdf,application/pdf" 
                            onChange={e => handleRawFileUpload(e, (url) => setNewBrochure({...newBrochure, fileUrl: url}))}
                            className="hidden" 
                            id="brochure-pdf-upload"
                          />
                          <label 
                            htmlFor="brochure-pdf-upload"
                            className="px-4 py-2 bg-brand-bg border border-brand-border text-[9px] font-bold uppercase tracking-widest cursor-pointer hover:border-brand-accent transition-colors"
                          >
                            Upload from Device
                          </label>
                          <span className="text-[9px] text-brand-muted uppercase">Max 950KB</span>
                        </div>
                        <input required value={newBrochure.fileUrl} onChange={e => setNewBrochure({...newBrochure, fileUrl: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="Or paste direct link (Google Drive/Hostinger)..." />
                        {newBrochure.fileUrl && newBrochure.fileUrl.startsWith('data:') && (
                           <p className="text-[9px] text-green-600 font-bold uppercase flex items-center gap-2">
                             <FileText size={10} /> PDF file attached and ready for upload.
                           </p>
                        )}
                      </div>
                      <p className="text-[9px] text-brand-muted mt-2 uppercase tracking-widest">
                        Tip: For large manuals, upload to Hostinger and paste the link here.
                      </p>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Thumbnail Image (Cover Art)</label>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={e => handleImageUpload(e, (url) => setNewBrochure({...newBrochure, thumbnailUrl: url}))}
                            className="hidden" 
                            id="brochure-thumb-upload"
                          />
                          <label 
                            htmlFor="brochure-thumb-upload"
                            className={`px-4 py-2 bg-brand-bg border border-brand-border text-[9px] font-bold uppercase tracking-widest cursor-pointer hover:border-brand-accent transition-colors flex items-center gap-2 ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            {isUploading ? (
                              <>
                                <div className="w-2 h-2 border-2 border-brand-accent border-t-transparent rounded-full animate-spin" />
                                Processing...
                              </>
                            ) : (
                              'Browse Files'
                            )}
                          </label>
                        </div>
                        <input value={newBrochure.thumbnailUrl} onChange={e => setNewBrochure({...newBrochure, thumbnailUrl: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="Or paste thumbnail image link..." />
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="bg-brand-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-all flex-1">{editingItemId ? 'Update Brochure' : 'Publish Brochure'}</button>
                      {editingItemId && <button type="button" onClick={handleCancelEdit} className="bg-white border border-brand-border text-brand-primary px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all whitespace-nowrap">Cancel</button>}
                    </div>
                  </form>
                </>
              )}
              {activeTab === 'project-categories' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <Plus size={20} className="text-brand-accent" />
                    New Gallery Category
                  </h3>
                  <form onSubmit={handleAddProjectCategory} className="space-y-6">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Category Name</label>
                      <input required value={newProjectCategory.name} onChange={e => setNewProjectCategory({...newProjectCategory, name: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="e.g., Residential Waterproofing" />
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="bg-brand-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
                        {editingItemId ? <Save size={14} /> : <Plus size={14} />} {editingItemId ? 'Save Changes' : 'Create Category'}
                      </button>
                      {editingItemId && <button type="button" onClick={handleCancelEdit} className="bg-white border border-brand-border text-brand-primary px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all whitespace-nowrap">Cancel</button>}
                    </div>
                  </form>
                </>
              )}
              {activeTab === 'brochure-categories' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <Plus size={20} className="text-brand-accent" />
                    New Brochure Category
                  </h3>
                  <form onSubmit={handleAddBrochureCategory} className="space-y-6">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Category Name</label>
                      <input required value={newBrochureCategory.name} onChange={e => setNewBrochureCategory({...newBrochureCategory, name: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" placeholder="e.g., Waterproofing Systems" />
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="bg-brand-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-all flex-1">{editingItemId ? 'Update Category' : 'Add Category'}</button>
                      {editingItemId && <button type="button" onClick={handleCancelEdit} className="bg-white border border-brand-border text-brand-primary px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all whitespace-nowrap">Cancel</button>}
                    </div>
                  </form>
                </>
              )}
              {activeTab === 'admins' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <Plus size={20} className="text-brand-accent" />
                    {editingItemId ? 'Modify Administrator Access' : 'Add Website Administrator'}
                  </h3>
                  <p className="text-[10px] text-brand-muted uppercase tracking-widest mb-6 leading-relaxed">
                    {editingItemId 
                      ? 'Update the permissions for this existing administrator.' 
                      : 'Grant administrative privileges to additional users. They must log in with this exact email via Google.'}
                  </p>
                  <form onSubmit={handleAddAdminEmail} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Login Email Address</label>
                        <input 
                          type="email" 
                          required 
                          disabled={!!editingItemId}
                          value={newAdminEmail} 
                          onChange={e => setNewAdminEmail(e.target.value)} 
                          className={`w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent ${editingItemId ? 'opacity-50 cursor-not-allowed' : ''}`} 
                          placeholder="user@example.com" 
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Assigned Role</label>
                        <select 
                          value={newAdminRole} 
                          onChange={e => setNewAdminRole(e.target.value as any)} 
                          className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent bg-white"
                        >
                          <option value="editor">Editor (Content Only)</option>
                          <option value="admin">Admin (Full Control)</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="flex-1 bg-brand-primary text-white py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-all">
                        {editingItemId ? 'Update Access Role' : 'Grant Admin Access'}
                      </button>
                      {editingItemId && (
                        <button type="button" onClick={handleCancelEdit} className="bg-white border border-brand-border text-brand-primary px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all">
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
              {activeTab === 'inquiries' && (
                <div className="space-y-8">
                  <h3 className="text-xl font-bold flex items-center gap-3">
                    <MessageSquare size={20} className="text-brand-accent" />
                    Technical Inquiries
                  </h3>
                  <div className="p-8 border border-brand-accent/20 bg-brand-accent/5">
                    <p className="text-xs font-bold text-brand-primary uppercase tracking-widest">Inquiry Pipeline Management</p>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-2">
                      <p className="text-[10px] text-brand-muted leading-relaxed max-w-md">
                        All site survey requests and technical briefs collected from the contact portal are displayed here. 
                        Use these leads to initiate the consultation process.
                      </p>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-brand-border shadow-sm">
                        <div className={`w-2 h-2 rounded-full ${notificationPermission === 'granted' ? 'bg-green-500' : notificationPermission === 'denied' ? 'bg-red-500' : 'bg-yellow-500 animate-pulse'}`}></div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-brand-primary">
                          {notificationPermission === 'granted' ? 'Notifications Active' : 
                           notificationPermission === 'denied' ? 'Notifications Blocked' : 'Enable Notifications'}
                        </span>
                        {notificationPermission === 'default' && (
                          <button 
                            onClick={() => Notification.requestPermission().then(p => setNotificationPermission(p))}
                            className="text-[9px] text-brand-accent font-black underline underline-offset-4 ml-1"
                          >
                            Allow
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'settings' && (
                <>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <Save size={20} className="text-brand-accent" />
                    Global Infrastructure Settings
                  </h3>
                  <form onSubmit={handleUpdateSettings} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted border-b pb-2">Communication Hub</h4>
                        <div>
                          <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Primary Line</label>
                          <input value={siteSettings.phone1} onChange={e => setSiteSettings({...siteSettings, phone1: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Secondary Line</label>
                          <input value={siteSettings.phone2} onChange={e => setSiteSettings({...siteSettings, phone2: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Technical Email</label>
                          <input value={siteSettings.email} onChange={e => setSiteSettings({...siteSettings, email: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                        </div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted border-b pb-2 mt-6">Social Assets</h4>
                        <div>
                          <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Facebook Profile URL</label>
                          <input value={siteSettings.facebookUrl} onChange={e => setSiteSettings({...siteSettings, facebookUrl: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Instagram Profile URL</label>
                          <input value={siteSettings.instagramUrl} onChange={e => setSiteSettings({...siteSettings, instagramUrl: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Google Profile/Search URL</label>
                          <input value={siteSettings.googleUrl} onChange={e => setSiteSettings({...siteSettings, googleUrl: e.target.value})} className="w-full border-b border-brand-border py-2 outline-none focus:border-brand-accent" />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-muted border-b pb-2">Impact Statistics</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-[9px] font-bold uppercase block mb-1">Stat 1 Value</label>
                            <input value={siteSettings.stat1_value} onChange={e => setSiteSettings({...siteSettings, stat1_value: e.target.value})} className="w-full border-b border-brand-border py-1 text-xs" />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold uppercase block mb-1">Stat 1 Label</label>
                            <input value={siteSettings.stat1_label} onChange={e => setSiteSettings({...siteSettings, stat1_label: e.target.value})} className="w-full border-b border-brand-border py-1 text-xs" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-[9px] font-bold uppercase block mb-1">Stat 2 Value</label>
                            <input value={siteSettings.stat2_value} onChange={e => setSiteSettings({...siteSettings, stat2_value: e.target.value})} className="w-full border-b border-brand-border py-1 text-xs" />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold uppercase block mb-1">Stat 2 Label</label>
                            <input value={siteSettings.stat2_label} onChange={e => setSiteSettings({...siteSettings, stat2_label: e.target.value})} className="w-full border-b border-brand-border py-1 text-xs" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                       <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted block mb-2">Corporate Address</label>
                       <textarea value={siteSettings.address} onChange={e => setSiteSettings({...siteSettings, address: e.target.value})} className="w-full border border-brand-border p-4 outline-none focus:border-brand-accent" rows={2} />
                    </div>

                    <button type="submit" className="bg-brand-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-brand-accent transition-all w-full">Update Global Assets</button>
                  </form>
                </>
              )}
              {status.message && (
                <div className={`mt-6 p-4 border rounded-sm flex items-center justify-between animate-in fade-in slide-in-from-bottom-2 ${status.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-brand-accent/10 border-brand-accent/20 text-brand-primary'}`}>
                  <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    {status.type === 'error' ? <X size={14} /> : <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />}
                    {status.message}
                  </span>
                  <button onClick={() => setStatus({ message: '', type: '' })} className="p-1 hover:bg-black/5 rounded-full transition-colors">
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* List Side */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">
              Active {activeTab.replace('-', ' ')} {items.length > 0 && `(${items.length})`}
            </h4>
            <div className="space-y-4">
              {loading ? (
                <div className="flex justify-center p-12">
                  <div className="w-6 h-6 border-2 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : items.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-brand-border text-[10px] uppercase font-bold text-brand-muted">No items indexed.</div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="group flex items-start justify-between p-4 bg-white border border-brand-border hover:border-brand-accent transition-all relative">
                    <div className="flex items-start gap-4 min-w-0 pr-8">
                      {activeTab === 'inquiries' ? (
                        <div className="w-10 h-10 bg-brand-primary flex items-center justify-center text-brand-accent shrink-0">
                          <MessageSquare size={14} />
                        </div>
                      ) : activeTab === 'brochures' ? (
                        <div className="w-10 h-10 bg-brand-accent flex items-center justify-center text-brand-primary shrink-0">
                          <FileText size={14} />
                        </div>
                      ) : item.imageUrl || item.image ? (
                        <img src={item.imageUrl || item.image || undefined} alt="" className="w-10 h-10 object-cover shrink-0" />
                      ) : (
                        <div className="w-10 h-10 bg-brand-bg flex items-center justify-center shrink-0"><ChevronRight size={14} className="text-brand-muted" /></div>
                      )}
                      
                      <div className="truncate w-full">
                        {activeTab === 'inquiries' ? (
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <p className="text-[11px] font-bold text-brand-primary uppercase truncate">{item.fullName}</p>
                              {item.notificationStatus === 'sent' ? (
                                <span className="text-[8px] text-green-600 font-bold uppercase tracking-widest flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Notify OK
                                </span>
                              ) : item.notificationStatus === 'failed' || item.notificationStatus === 'missing_config' ? (
                                <span className="text-[8px] text-red-600 font-bold uppercase tracking-widest flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> Notify Fail
                                </span>
                              ) : (
                                <span className="text-[8px] text-brand-muted font-bold uppercase tracking-widest flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 bg-brand-muted rounded-full"></span> Notify Pending
                                </span>
                              )}
                            </div>
                            <p className="text-[9px] text-brand-accent font-black uppercase tracking-widest">{item.functionalNeed}</p>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                              {item.email && <p className="text-[8px] text-brand-muted font-medium">E: {item.email}</p>}
                              {item.phone && <p className="text-[8px] text-brand-muted font-medium">P: {item.phone}</p>}
                              {!item.email && !item.phone && <p className="text-[8px] text-brand-muted font-medium">{item.contactMode}</p>}
                            </div>

                            {item.notificationError && (
                              <p className="text-[8px] text-red-500 font-medium italic">Error: {item.notificationError}</p>
                            )}

                            <div className="mt-2 text-[10px] text-brand-primary leading-relaxed bg-brand-bg p-3 border-l-2 border-brand-border italic">
                              "{item.projectIntent}"
                            </div>
                            
                            <div className="flex items-center gap-4 mt-3">
                              <button 
                                onClick={() => handleResendNotification(item)}
                                className="text-[8px] font-black uppercase tracking-widest text-brand-accent hover:underline flex items-center gap-1"
                              >
                                <MessageSquare size={10} /> Resend Notification
                              </button>
                              <span className="text-[8px] text-brand-muted uppercase font-medium">
                                {new Date(item.createdAt).toLocaleString()}
                              </span>
                            </div>

                            {item.company && <p className="text-[8px] text-brand-muted uppercase mt-1">Enterprise: {item.company}</p>}
                          </div>
                        ) : activeTab === 'project-categories' ? (
                          <>
                            <p className="text-[11px] font-bold text-brand-primary uppercase truncate">{item.name}</p>
                            <p className="text-[8px] text-brand-muted uppercase tracking-widest mt-0.5">Gallery Tag</p>
                          </>
                        ) : activeTab === 'brochure-categories' ? (
                          <>
                            <p className="text-[11px] font-bold text-brand-primary uppercase truncate">{item.name}</p>
                            <p className="text-[8px] text-brand-muted uppercase tracking-widest mt-0.5">Custom Brochure Filter</p>
                          </>
                        ) : activeTab === 'admins' ? (
                          <>
                            <p className="text-[11px] font-bold text-brand-primary lowercase truncate">{item.email}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 ${item.role === 'admin' ? 'bg-brand-accent text-brand-primary' : 'bg-brand-bg text-brand-muted'}`}>
                                {item.role || 'editor'}
                              </span>
                              <span className="text-[8px] text-brand-muted uppercase tracking-widest">Administrator</span>
                            </div>
                          </>
                        ) : activeTab === 'brochures' ? (
                          <>
                            <p className="text-[11px] font-bold text-brand-primary uppercase truncate">{item.title}</p>
                            <span className="text-[8px] bg-brand-bg text-brand-accent px-1.5 py-0.5 font-bold uppercase tracking-widest">
                              {item.category || 'RESOURCES'}
                            </span>
                            <div className="flex gap-2 mt-2">
                              <a href={item.fileUrl} target="_blank" rel="noopener noreferrer" className="text-[8px] text-brand-accent font-black uppercase tracking-widest hover:underline flex items-center gap-1">
                                <Download size={10} /> View Document
                              </a>
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="text-[11px] font-bold text-brand-primary uppercase truncate">{item.title || item.name}</p>
                            <p className="text-[8px] text-brand-muted uppercase tracking-widest">
                              {activeTab === 'products' ? 
                                (categories.find(c => c.id === item.categoryId)?.title || 'Uncategorized') : 
                                (item.category || item.description || 'General')}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2 z-50">
                      {activeTab !== 'inquiries' && (
                        <button 
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleEditItem(item); }} 
                          className="p-2 transition-all shadow-sm border rounded-sm flex items-center justify-center text-brand-muted hover:text-white hover:bg-brand-accent bg-white border-brand-border"
                          title="Edit Item"
                        >
                          <Edit size={14} />
                        </button>
                      )}
                      <button 
                        onClick={(e) => handleDelete(e, item.id)} 
                        className={`p-2 transition-all shadow-sm border rounded-sm flex items-center justify-center ${confirmDeleteId === item.id ? 'bg-red-500 text-white border-red-500' : 'text-brand-muted hover:text-white hover:bg-red-500 bg-white border-brand-border'}`}
                        title="Permanent Delete"
                      >
                        {confirmDeleteId === item.id ? <span className="text-[10px] font-bold uppercase px-1">Confirm</span> : <Trash2 size={14} />}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="text-center text-[10px] font-bold tracking-[0.2em] text-brand-muted opacity-50">
          AARUNKIT ENTERPRISE • SYSTEMS MANAGEMENT V1.0
        </div>
      </div>
    </div>
  );
}
