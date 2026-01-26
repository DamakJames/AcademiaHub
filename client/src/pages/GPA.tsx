import { Sidebar, MobileNav } from "@/components/Sidebar";
import { useGpaRecords, useAddGpaRecord, useDeleteGpaRecord } from "@/hooks/use-gpa";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, TrendingUp } from "lucide-react";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function GPA() {
  const { user } = useAuth();
  const { data: records, isLoading } = useGpaRecords();
  const addRecord = useAddGpaRecord();
  const deleteRecord = useDeleteGpaRecord();

  const [form, setForm] = useState({
    courseTitle: "",
    creditUnit: "3",
    grade: "A"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;
    
    addRecord.mutate({
      userId: user.id, // In real backend, this would be inferred from session
      courseTitle: form.courseTitle,
      creditUnit: parseInt(form.creditUnit),
      grade: form.grade
    }, {
      onSuccess: () => setForm(prev => ({ ...prev, courseTitle: "" }))
    });
  };

  // Simple GPA Calculation
  const gradePoints: Record<string, number> = { 'A': 5, 'B': 4, 'C': 3, 'D': 2, 'E': 1, 'F': 0 };
  
  const calculateGPA = () => {
    if (!records || records.length === 0) return 0;
    const totalUnits = records.reduce((acc, curr) => acc + curr.creditUnit, 0);
    const totalPoints = records.reduce((acc, curr) => acc + (curr.creditUnit * gradePoints[curr.grade]), 0);
    return totalUnits ? (totalPoints / totalUnits).toFixed(2) : 0;
  };

  const chartData = records?.map((r, i) => ({
    name: r.courseTitle.substring(0, 6),
    points: gradePoints[r.grade]
  }));

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30 px-6 flex items-center justify-between">
          <h1 className="text-xl font-display font-semibold">GPA Calculator</h1>
        </header>

        <div className="p-6 max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
          
          {/* Stats Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-center justify-between">
              <div>
                <p className="text-muted-foreground font-medium">Cumulative GPA</p>
                <h2 className="text-4xl font-bold text-primary mt-1">{calculateGPA()}</h2>
              </div>
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
            </div>

            {/* Chart */}
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm h-80">
              <h3 className="text-lg font-semibold mb-6">Performance Trend</h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 5]} />
                  <Tooltip 
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="points" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Table */}
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border">
                <h3 className="text-lg font-semibold">Course History</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left font-medium text-muted-foreground">Course</th>
                      <th className="px-6 py-3 text-left font-medium text-muted-foreground">Units</th>
                      <th className="px-6 py-3 text-left font-medium text-muted-foreground">Grade</th>
                      <th className="px-6 py-3 text-right font-medium text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {records?.map((record) => (
                      <tr key={record.id} className="group hover:bg-muted/30">
                        <td className="px-6 py-4 font-medium">{record.courseTitle}</td>
                        <td className="px-6 py-4">{record.creditUnit}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-xs ${
                            record.grade === 'A' ? 'bg-green-100 text-green-700' :
                            record.grade === 'B' ? 'bg-blue-100 text-blue-700' :
                            record.grade === 'F' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {record.grade}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => deleteRecord.mutate(record.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {records?.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                          No records added yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div>
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm sticky top-24">
              <h3 className="text-lg font-semibold mb-6">Add Course</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Course Title</label>
                  <Input 
                    placeholder="e.g. MTH 101" 
                    value={form.courseTitle}
                    onChange={e => setForm({...form, courseTitle: e.target.value})}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Units</label>
                    <Select value={form.creditUnit} onValueChange={v => setForm({...form, creditUnit: v})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6].map(u => (
                          <SelectItem key={u} value={u.toString()}>{u}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Grade</label>
                    <Select value={form.grade} onValueChange={v => setForm({...form, grade: v})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['A', 'B', 'C', 'D', 'E', 'F'].map(g => (
                          <SelectItem key={g} value={g}>{g}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={addRecord.isPending}>
                  <Plus className="w-4 h-4 mr-2" />
                  {addRecord.isPending ? "Adding..." : "Add Course"}
                </Button>
              </form>
            </div>
          </div>

        </div>
      </main>
      <MobileNav />
    </div>
  );
}
