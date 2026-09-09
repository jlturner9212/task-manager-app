class Task < ApplicationRecord
  belongs_to :project

  # Keep existing numeric values stable; changing them would reinterpret saved tasks.
  enum :status, { pending: 0, in_progress: 1, completed: 2, not_started: 3 }
  enum :priority, { low: 0, medium: 1, high: 2 }

  validates :title, presence: true
end
