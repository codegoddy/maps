"use client";

import { useState, useEffect } from 'react';
import { MessageSquare, Send, ThumbsUp, Clock, User, LogIn } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ImprovementComments() {
  const { user, isAuthenticated } = useAuth();
  const [improvements, setImprovements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImprovement, setSelectedImprovement] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');

  // Fetch improvements from API
  useEffect(() => {
    const fetchImprovements = async () => {
      try {
        const response = await fetch(`${API_URL}/api/improvements`);
        if (response.ok) {
          const data = await response.json();
          setImprovements(data);
        } else {
          console.error('Failed to fetch improvements');
          setImprovements([]);
        }
      } catch (error) {
        console.error('Error fetching improvements:', error);
        setImprovements([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchImprovements();
  }, []);

  // Fetch comments for an improvement when selected
  const fetchComments = async (improvementId) => {
    try {
      const response = await fetch(`${API_URL}/api/improvements/${improvementId}/comments`);
      if (response.ok) {
        const data = await response.json();
        setComments(prev => ({ ...prev, [improvementId]: data }));
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const getUserName = () => {
    if (isAuthenticated && user) {
      return user.name || user.email || 'User';
    }
    return 'Guest User';
  };

  const getUserInitial = () => {
    if (isAuthenticated && user) {
      return (user.name || user.email || 'U')[0].toUpperCase();
    }
    return 'G';
  };

  const handleAddComment = async (improvementId) => {
    if (!newComment.trim()) return;

    try {
      const response = await fetch(`${API_URL}/api/improvements/${improvementId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: newComment,
          author_name: getUserName()
        }),
      });

      if (response.ok) {
        const newCommentData = await response.json();
        setComments(prev => ({
          ...prev,
          [improvementId]: [...(prev[improvementId] || []), newCommentData],
        }));
        setNewComment('');
      } else {
        console.error('Failed to add comment');
      }
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleLikeComment = async (improvementId, commentId) => {
    try {
      const response = await fetch(`${API_URL}/api/improvements/comments/${commentId}/like`, {
        method: 'POST',
      });

      if (response.ok) {
        const updatedComment = await response.json();
        setComments(prev => ({
          ...prev,
          [improvementId]: prev[improvementId].map((c) =>
            c.id === commentId ? updatedComment : c
          ),
        }));
      }
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const handleToggleComments = async (improvementId) => {
    if (selectedImprovement === improvementId) {
      setSelectedImprovement(null);
    } else {
      setSelectedImprovement(improvementId);
      // Fetch comments if not already loaded
      if (!comments[improvementId]) {
        await fetchComments(improvementId);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'In Progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'Scheduled': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      default: return 'bg-white/20 text-white border-white/50';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'TBD';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatCommentTime = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
        <span className="ml-3 text-text-muted">Loading improvements...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Guest User Prompt */}
      {!isAuthenticated && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 flex items-center gap-3">
          <LogIn className="w-5 h-5 text-yellow-400" />
          <p className="text-yellow-300 text-sm">
            <strong>Tip:</strong> Sign in to have your name shown on your comments
          </p>
        </div>
      )}

      {/* No Improvements Message */}
      {improvements.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-2xl border border-glass-border">
          <div className="text-4xl mb-3">🚧</div>
          <h3 className="text-xl font-semibold text-white mb-1">No Road Improvements Yet</h3>
          <p className="text-text-muted">Check back soon for updates on road improvement projects in your area.</p>
        </div>
      ) : (
        /* Improvements List */
        <div className="space-y-4">
          {improvements.map((improvement) => (
            <div 
              key={improvement.id}
              className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl overflow-hidden"
            >
              {/* Improvement Header */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{improvement.title}</h3>
                    <p className="text-text-muted text-sm mt-1">📍 {improvement.location || 'Location TBD'}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(improvement.status)}`}>
                    {improvement.status}
                  </span>
                </div>
                
                <p className="text-text-muted text-sm mb-4">{improvement.description || 'No description available.'}</p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-text-muted mb-2">
                    <span>Progress</span>
                    <span>{improvement.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${
                        improvement.status === 'Completed' ? 'bg-emerald-500' :
                        improvement.status === 'In Progress' ? 'bg-blue-500' :
                        'bg-yellow-500'
                      }`}
                      style={{ width: `${improvement.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted">
                  <span>🛠️ {improvement.team || 'Team TBD'}</span>
                  <span>📅 Started: {formatDate(improvement.startDate)}</span>
                  <span>🎯 Expected: {formatDate(improvement.expectedCompletion)}</span>
                </div>

                {/* Toggle Comments */}
                <button
                  onClick={() => handleToggleComments(improvement.id)}
                  className="mt-4 flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  {(comments[improvement.id]?.length || 0)} Comments
                  <span className="text-text-muted">
                    {selectedImprovement === improvement.id ? '▲' : '▼'}
                  </span>
                </button>
              </div>

              {/* Comments Section */}
              {selectedImprovement === improvement.id && (
                <div className="border-t border-glass-border bg-black/20 p-5">
                  {/* Add Comment */}
                  <div className="flex gap-3 mb-4">
                    <div className={`w-8 h-8 ${isAuthenticated ? 'bg-gradient-to-br from-emerald-500 to-blue-500' : 'bg-gradient-to-br from-gray-500 to-gray-600'} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold text-xs">{getUserInitial()}</span>
                    </div>
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder={isAuthenticated ? "Add a comment..." : "Add a comment as Guest..."}
                        className="flex-1 px-4 py-2 bg-white/10 border border-glass-border rounded-xl text-white text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        onKeyPress={(e) => e.key === 'Enter' && handleAddComment(improvement.id)}
                      />
                      <button
                        onClick={() => handleAddComment(improvement.id)}
                        disabled={!newComment.trim()}
                        className="px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Commenting as info */}
                  {isAuthenticated && user && (
                    <p className="text-emerald-400 text-xs mb-4 ml-11">
                      Commenting as {user.name || user.email}
                    </p>
                  )}

                  {/* Comments List */}
                  <div className="space-y-3">
                    {(comments[improvement.id] || []).length === 0 ? (
                      <p className="text-text-muted text-sm text-center py-4">
                        No comments yet. Be the first to share your thoughts!
                      </p>
                    ) : (
                      (comments[improvement.id] || []).map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-white text-sm font-medium">{comment.authorName || comment.author_name}</span>
                              <span className="text-text-muted text-xs flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatCommentTime(comment.createdAt || comment.created_at)}
                              </span>
                            </div>
                            <p className="text-text-muted text-sm">{comment.text}</p>
                            <button
                              onClick={() => handleLikeComment(improvement.id, comment.id)}
                              className="mt-2 flex items-center gap-1 text-xs text-text-muted hover:text-emerald-400 transition-colors"
                            >
                              <ThumbsUp className="w-3 h-3" />
                              {comment.likes > 0 && comment.likes}
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
