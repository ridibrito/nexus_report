'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, Upload, Loader2, CheckCircle, User } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';

export function AvatarUpload() {
  const { user } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Carregar avatar existente quando o componente montar
  useEffect(() => {
    const loadAvatar = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        // Tentar carregar o avatar do user_metadata
        const currentAvatarUrl = user.user_metadata?.avatar_url;
        if (currentAvatarUrl) {
          setAvatarUrl(currentAvatarUrl);
        }
      } catch (err) {
        console.error('Erro ao carregar avatar:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAvatar();
  }, [user]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!user) {
      setError('Usuário não autenticado');
      return;
    }

    // Validar tipo de arquivo
    if (!file.type.startsWith('image/')) {
      setError('Por favor, selecione apenas arquivos de imagem');
      return;
    }

    // Validar tamanho (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('A imagem deve ter no máximo 5MB');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess(false);

    try {
      // Gerar nome único para o arquivo
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      // Usar o ID do usuário na estrutura de pastas
      const filePath = `${user.id}/${fileName}`;

      // Tentar fazer upload para o Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('avatar')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        // Mensagens de erro mais específicas
        if (uploadError.message.includes('bucket')) {
          throw new Error('Bucket de storage não configurado. Configure o bucket "avatar" no Supabase.');
        } else if (uploadError.message.includes('policy') || uploadError.message.includes('RLS')) {
          throw new Error('Erro de permissão. Verifique se as políticas de storage foram configuradas corretamente.');
        } else if (uploadError.message.includes('auth')) {
          throw new Error('Erro de autenticação. Faça login novamente.');
        } else if (uploadError.message.includes('duplicate')) {
          throw new Error('Arquivo já existe. Tente com um nome diferente.');
        } else {
          throw new Error(`Erro no upload: ${uploadError.message}`);
        }
      }

      // Obter URL pública da imagem
      const { data: { publicUrl } } = supabase.storage
        .from('avatar')
        .getPublicUrl(filePath);

      // Atualizar estado local
      setAvatarUrl(publicUrl);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);

      // Atualizar perfil do usuário com a nova URL do avatar
      const { data: updateData, error: updateError } = await supabase.auth.updateUser({
        data: { avatar_url: publicUrl }
      });

      if (updateError) {
        console.error('Erro ao atualizar avatar:', updateError);
        setError('Upload realizado, mas erro ao atualizar perfil. Tente novamente.');
      } else {
        console.log('Avatar atualizado com sucesso:', publicUrl);
      }

    } catch (err: any) {
      setError(err.message || 'Erro ao fazer upload da imagem');
    } finally {
      setUploading(false);
    }
  };

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-5 h-5" />
            <span>Foto do Perfil</span>
          </CardTitle>
          <CardDescription>
            Adicione uma foto para personalizar seu perfil
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="ml-2">Carregando...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Camera className="w-5 h-5" />
          <span>Foto do Perfil</span>
        </CardTitle>
        <CardDescription>
          Adicione uma foto para personalizar seu perfil
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-4">
          {/* Avatar Preview */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-gray-400" />
              )}
            </div>
            
            {/* Botão da câmera */}
            <button
              onClick={handleCameraClick}
              disabled={uploading}
              className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* Mensagens de erro/sucesso */}
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md w-full">
              <div className="font-medium mb-1">Erro no Upload</div>
              <div>{error}</div>
            </div>
          )}
          {success && (
            <div className="p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md flex items-center space-x-2 w-full">
              <CheckCircle className="w-4 h-4" />
              <span>Avatar atualizado com sucesso!</span>
            </div>
          )}

          {/* Botão de ação */}
          <Button
            onClick={handleUploadClick}
            disabled={uploading}
            variant="outline"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Fazendo upload...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Escolher Imagem
              </>
            )}
          </Button>

          {/* Input file oculto */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />

          {/* Instruções */}
          <div className="text-xs text-gray-500 text-center">
            <p>Formatos aceitos: JPG, PNG, GIF</p>
            <p>Tamanho máximo: 5MB</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 