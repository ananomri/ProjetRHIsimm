import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const View = () => {
    const { id } = useParams();
    const [teacher, setTeacher] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTeacher = async () => {
            try {
                const response = await axios.get(`http://localhost:3100/api/teachers/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                if (response.data.success) {
                    setTeacher(response.data.teacher);
                } else {
                    setError("Enseignant non trouvé");
                }
            } catch (err) {
                setError(err.response?.data?.error || "Erreur de chargement");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTeacher();
    }, [id]);

    if (loading) return <div className="text-center mt-10">Chargement...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!teacher) return <div className="text-center mt-10">Aucune donnée d'enseignant disponible</div>;

    return (
        <div className='max-w-4xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
            <div className='flex flex-col md:flex-row gap-8'>
                {/* Photo de profil */}
                <div className='w-full md:w-1/3 flex flex-col items-center'>
                    <img 
                        src={teacher.userId?.profileImage 
                            ? `http://localhost:3100/upload/${teacher.userId.profileImage}` 
                            : '/default-profile.png'}
                        alt="Profile"
                        className='w-48 h-48 rounded-full border-4 border-white shadow-md'
                    />
                    <h2 className='mt-4 text-xl font-bold'>{teacher.userId?.name || 'N/A'}</h2>
                    <p className='text-gray-600'>{teacher.grade || 'N/A'}</p>
                </div>

                {/* Détails */}
                <div className='w-full md:w-2/3'>
                    <h3 className='text-xl font-semibold mb-4'>Informations Personnelles</h3>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <p className='font-medium text-gray-700'>Matricule:</p>
                            <p>{teacher.teacherId || 'N/A'}</p>
                        </div>
                        <div>
                            <p className='font-medium text-gray-700'>Email:</p>
                            <p>{teacher.userId?.email || 'N/A'}</p>
                        </div>
                        <div>
                            <p className='font-medium text-gray-700'>Date de Naissance:</p>
                            <p>{teacher.dob ? new Date(teacher.dob).toLocaleDateString() : 'N/A'}</p>
                        </div>
                        <div>
                            <p className='font-medium text-gray-700'>Genre:</p>
                            <p>{teacher.gender === 'male' ? 'Masculin' : 'Féminin'}</p>
                        </div>
                    </div>

                    <h3 className='text-xl font-semibold mt-8 mb-4'>Informations Professionnelles</h3>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <p className='font-medium text-gray-700'>Spécialité:</p>
                            <p>{teacher.specialite || 'N/A'}</p>
                        </div>
                        <div>
                            <p className='font-medium text-gray-700'>Ancienneté:</p>
                            <p>{teacher.anciennete} ans</p>
                        </div>
                        <div>
                            <p className='font-medium text-gray-700'>Département:</p>
                            <p>{teacher.department?.dep_name || 'N/A'}</p>
                        </div>
                    </div>

                    {teacher.diplomes?.length > 0 && (
                        <>
                            <h3 className='text-xl font-semibold mt-8 mb-4'>Diplômes</h3>
                            <ul className='list-disc pl-5'>
                                {teacher.diplomes.map((diplome, index) => (
                                    <li key={index}>{diplome.intitule} ({diplome.anneeObtention})</li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default View;